import { db } from "@/lib/db/drizzle";
import { projects } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getProjectsByUser(userId: string) {
  return db.select().from(projects).where(eq(projects.userId, userId));
}

export async function getProjectById(id: string) {
  const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return result[0] ?? null;
}

export async function createProject(data: { userId: string; title: string; description?: string }) {
  const result = await db.insert(projects).values(data).returning();
  return result[0];
}
