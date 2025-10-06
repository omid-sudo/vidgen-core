import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { sendJobToQueue } from "@/lib/queue/producer";
import { isValidJobType } from "@/lib/queue/job_types";
import { logger } from "@/lib/utils/logger";

export async function GET(request: NextRequest) {
  try {
    const limit = Math.min(100, parseInt(request.nextUrl.searchParams.get("limit") || "50"));
    const offset = Math.max(0, parseInt(request.nextUrl.searchParams.get("offset") || "0"));

    const data = await db.select().from(jobs)
      .orderBy(desc(jobs.createdAt)).limit(limit).offset(offset);
    return NextResponse.json(data);
  } catch (error) {
    logger.error("api/jobs", "Failed to list jobs", error);
    return NextResponse.json({ error: "Failed to list jobs" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, payload } = body;

    if (!type) {
      return NextResponse.json({ error: "Job type is required" }, { status: 400 });
    }
    if (!isValidJobType(type)) {
      return NextResponse.json({ error: `Invalid job type: ${type}` }, { status: 400 });
    }

    const result = await db.insert(jobs).values({
      type, payload: payload || {},
    }).returning();

    const job = result[0];
    await sendJobToQueue(job.id, type, payload || {});
    logger.info("api/jobs", `Job created: ${job.id} (${type})`);

    return NextResponse.json(job, { status: 201 });
  } catch (error) {
    logger.error("api/jobs", "Failed to create job", error);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}
