import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { sendJobToQueue } from "@/lib/queue/producer";

export async function GET(request: NextRequest) {
  try {
    const url = request.nextUrl;
    const limit = parseInt(url.searchParams.get("limit") || "50");
    const offset = parseInt(url.searchParams.get("offset") || "0");

    const data = await db.select().from(jobs)
      .orderBy(desc(jobs.createdAt))
      .limit(limit).offset(offset);

    return NextResponse.json(data);
  } catch (error) {
    console.error("[GET /api/jobs]", error);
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

    const result = await db.insert(jobs).values({
      type, payload: payload || {},
    }).returning();

    const job = result[0];
    await sendJobToQueue(job.id, type, payload);

    return NextResponse.json(job, { status: 201 });
  } catch (error) {
    console.error("[POST /api/jobs]", error);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}
