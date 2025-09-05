import { db } from "@/lib/db/drizzle";
import { demoProjects, demoConcepts, demoVideos } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { runGenerationPipeline } from "@/lib/ai/pipeline";
import { sendJobToQueue } from "@/lib/queue/producer";
import { jobs } from "@/lib/db/schema";

export async function runDemoWorkflow(params: {
  projectId: string;
  description: string;
  provider?: string;
  async?: boolean;
}) {
  if (params.async) {
    return runAsyncWorkflow(params);
  }
  return runSyncWorkflow(params);
}

async function runSyncWorkflow(params: {
  projectId: string;
  description: string;
  provider?: string;
}) {
  const pipeline = await runGenerationPipeline({
    description: params.description,
    provider: params.provider,
  });

  const [concept] = await db.insert(demoConcepts).values({
    projectId: params.projectId,
    title: pipeline.concept.title,
    description: pipeline.concept.description,
  }).returning();

  const [video] = await db.insert(demoVideos).values({
    conceptId: concept.id,
    prompt: pipeline.concept.suggestedPrompt,
    videoUrl: pipeline.videoUrl,
    status: pipeline.videoUrl ? "completed" : "failed",
  }).returning();

  return { concept, video };
}

async function runAsyncWorkflow(params: {
  projectId: string;
  description: string;
  provider?: string;
}) {
  const [concept] = await db.insert(demoConcepts).values({
    projectId: params.projectId,
    title: "Generating...",
    description: params.description,
  }).returning();

  const [job] = await db.insert(jobs).values({
    type: "demo_video_generation",
    payload: { conceptId: concept.id, description: params.description },
  }).returning();

  await sendJobToQueue(job.id, "demo_video_generation", {
    conceptId: concept.id, description: params.description,
  });

  return { concept, jobId: job.id };
}

export async function getProjectSummary(projectId: string) {
  const concepts = await db.select().from(demoConcepts)
    .where(eq(demoConcepts.projectId, projectId));

  const videoPromises = concepts.map(c =>
    db.select().from(demoVideos).where(eq(demoVideos.conceptId, c.id))
  );
  const videoGroups = await Promise.all(videoPromises);

  return {
    conceptCount: concepts.length,
    videoCount: videoGroups.flat().length,
    concepts: concepts.map((c, i) => ({
      ...c, videos: videoGroups[i],
    })),
  };
}
