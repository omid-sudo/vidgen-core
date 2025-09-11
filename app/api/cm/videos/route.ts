import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { videos, channels } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const allVideos = await db.select().from(videos)
      .orderBy(desc(videos.createdAt)).limit(100);
    const allChannels = await db.select().from(channels);

    return NextResponse.json({
      videos: allVideos,
      channels: allChannels,
      summary: { totalVideos: allVideos.length, totalChannels: allChannels.length },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}
