import { NextRequest, NextResponse } from "next/server";
import { runGenerationPipeline } from "@/lib/ai/pipeline";
import { db } from "@/lib/db/drizzle";
import { demoProjects, demoConcepts, demoVideos } from "@/lib/db/schema";

export async function POST(request: NextRequest) {
  try {
    const { projectName, description, provider } = await request.json();
    if (!projectName || !description) {
      return NextResponse.json(
        { error: "projectName and description required" }, { status: 400 }
      );
    }

    const [project] = await db.insert(demoProjects)
      .values({ name: projectName, description }).returning();

    const pipeline = await runGenerationPipeline({ description, provider });

    const [concept] = await db.insert(demoConcepts).values({
      projectId: project.id,
      title: pipeline.concept.title,
      description: pipeline.concept.description,
    }).returning();

    const [video] = await db.insert(demoVideos).values({
      conceptId: concept.id,
      prompt: pipeline.concept.suggestedPrompt,
      videoUrl: pipeline.videoUrl,
      status: pipeline.videoUrl ? "completed" : "failed",
    }).returning();

    return NextResponse.json({
      project, concept, video,
    }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/workflows]", error);
    return NextResponse.json({ error: "Workflow failed" }, { status: 500 });
  }
}
