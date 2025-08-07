import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getJobById(id: string) {
  const result = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getJobsByType(type: string, limit: number = 50) {
  return db.select().from(jobs)
    .where(eq(jobs.type, type))
    .orderBy(desc(jobs.createdAt))
    .limit(limit);
}

export async function updateJobStatus(
  id: string,
  status: string,
  extra?: { resultUrl?: string; errorMessage?: string }
) {
  return db.update(jobs).set({
    status: status as any,
    ...extra,
    updatedAt: new Date(),
  }).where(eq(jobs.id, id));
}
