import { db } from "@/lib/db/drizzle";
import { videoIdeas } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getIdeasByProject(projectId: string) {
  return db.select().from(videoIdeas).where(eq(videoIdeas.projectId, projectId));
}

export async function createIdea(data: {
  projectId: string;
  title: string;
  description?: string;
  prompt?: string;
}) {
  const result = await db.insert(videoIdeas).values(data).returning();
  return result[0];
}
