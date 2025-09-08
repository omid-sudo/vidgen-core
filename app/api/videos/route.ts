import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { videos } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "20");
    const offset = parseInt(request.nextUrl.searchParams.get("offset") || "0");
    const channelId = request.nextUrl.searchParams.get("channelId");

    let query = db.select().from(videos).orderBy(desc(videos.createdAt));
    if (channelId) {
      query = query.where(eq(videos.channelId, channelId)) as any;
    }

    const data = await query.limit(limit).offset(offset);
    return NextResponse.json(data);
  } catch (error) {
    console.error("[GET /api/videos]", error);
    return NextResponse.json({ error: "Failed to list videos" }, { status: 500 });
  }
}
