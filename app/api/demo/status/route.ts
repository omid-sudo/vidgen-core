import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoVideos, demoConcepts, demoProjects } from "@/lib/db/schema";
import { count } from "drizzle-orm";

export async function GET() {
  try {
    const [projectCount] = await db.select({ count: count() }).from(demoProjects);
    const [conceptCount] = await db.select({ count: count() }).from(demoConcepts);
    const [videoCount] = await db.select({ count: count() }).from(demoVideos);

    return NextResponse.json({
      projects: projectCount.count,
      concepts: conceptCount.count,
      videos: videoCount.count,
    });
  } catch (error) {
    console.error("[GET /api/demo/status]", error);
    return NextResponse.json({ error: "Failed to get status" }, { status: 500 });
  }
}
