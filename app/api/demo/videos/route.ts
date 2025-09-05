import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoVideos } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { parsePagination } from "@/lib/utils/pagination";

export async function GET(request: NextRequest) {
  try {
    const { pageSize, offset } = parsePagination(request.nextUrl.searchParams);
    const conceptId = request.nextUrl.searchParams.get("conceptId");

    let query = db.select().from(demoVideos).orderBy(desc(demoVideos.createdAt));

    if (conceptId) {
      query = query.where(eq(demoVideos.conceptId, conceptId)) as any;
    }

    const videos = await query.limit(pageSize).offset(offset);
    return NextResponse.json({ data: videos });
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
    return NextResponse.json({ data: result[0] }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/videos]", error);
    return NextResponse.json({ error: "Failed to create video" }, { status: 500 });
  }
}
