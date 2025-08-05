import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { sendJobToQueue } from "@/lib/queue/producer";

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
