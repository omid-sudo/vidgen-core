import { db } from "@/lib/db/drizzle";
import { demoProjects, demoConcepts, demoVideos } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getDemoProjects() {
  return db.select().from(demoProjects).orderBy(desc(demoProjects.createdAt));
}

export async function getDemoConceptsByProject(projectId: string) {
  return db.select().from(demoConcepts)
    .where(eq(demoConcepts.projectId, projectId))
    .orderBy(desc(demoConcepts.createdAt));
}

export async function getDemoVideosByConcept(conceptId: string) {
  return db.select().from(demoVideos)
    .where(eq(demoVideos.conceptId, conceptId))
    .orderBy(desc(demoVideos.createdAt));
}

export async function createDemoConcept(data: {
  projectId: string; title: string; description?: string;
}) {
  const result = await db.insert(demoConcepts).values(data).returning();
  return result[0];
}

export async function createDemoVideo(data: {
  conceptId: string; prompt: string; videoUrl?: string;
}) {
  const result = await db.insert(demoVideos).values(data).returning();
  return result[0];
}
