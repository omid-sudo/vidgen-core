import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";
import { sendJobToQueue } from "./producer";

const MAX_RETRIES = 3;

export async function retryJob(jobId: string): Promise<boolean> {
  const result = await db.select().from(jobs).where(eq(jobs.id, jobId)).limit(1);
  const job = result[0];

  if (!job) return false;
  if (job.attempts >= MAX_RETRIES) {
    await db.update(jobs).set({
      status: "failed",
      errorMessage: `Max retries (${MAX_RETRIES}) exceeded`,
    }).where(eq(jobs.id, jobId));
    return false;
  }

  await db.update(jobs).set({
    status: "pending",
    attempts: sql`${jobs.attempts} + 1`,
  }).where(eq(jobs.id, jobId));

  await sendJobToQueue(jobId, job.type, job.payload as Record<string, unknown>);
  return true;
}
