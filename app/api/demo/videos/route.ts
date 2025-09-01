import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoVideos } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "20");
    const videos = await db.select().from(demoVideos)
      .orderBy(desc(demoVideos.createdAt)).limit(limit);
    return NextResponse.json(videos);
  } catch (error) {
    console.error("[GET /api/demo/videos]", error);
    return NextResponse.json({ error: "Failed to list videos" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { conceptId, prompt } = body;
    if (!conceptId || !prompt) {
      return NextResponse.json({ error: "conceptId and prompt required" }, { status: 400 });
    }

    const result = await db.insert(demoVideos)
      .values({ conceptId, prompt }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/videos]", error);
    return NextResponse.json({ error: "Failed to create video" }, { status: 500 });
  }
}
