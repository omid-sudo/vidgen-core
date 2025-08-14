import { db } from "@/lib/db/drizzle";
import { demoProjects, demoConcepts } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getDemoProjects() {
  return db.select().from(demoProjects).orderBy(desc(demoProjects.createdAt));
}

export async function getDemoConceptsByProject(projectId: string) {
  return db.select().from(demoConcepts)
    .where(eq(demoConcepts.projectId, projectId))
    .orderBy(desc(demoConcepts.createdAt));
}

export async function createDemoConcept(data: {
  projectId: string; title: string; description?: string;
}) {
  const result = await db.insert(demoConcepts).values(data).returning();
  return result[0];
}
