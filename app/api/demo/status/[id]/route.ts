import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoVideos, demoConcepts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const video = await db.select().from(demoVideos)
      .where(eq(demoVideos.id, params.id)).limit(1);

    if (!video.length) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 });
    }

    const concept = await db.select().from(demoConcepts)
      .where(eq(demoConcepts.id, video[0].conceptId)).limit(1);

    return NextResponse.json({
      video: video[0],
      concept: concept[0] || null,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to get status" }, { status: 500 });
  }
}
