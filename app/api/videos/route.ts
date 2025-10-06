import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { videos } from "@/lib/db/schema";
import { desc, eq, count } from "drizzle-orm";
import { parsePagination } from "@/lib/utils/pagination";
import { logger } from "@/lib/utils/logger";

export async function GET(request: NextRequest) {
  try {
    const { pageSize, offset, page } = parsePagination(request.nextUrl.searchParams);
    const channelId = request.nextUrl.searchParams.get("channelId");

    let baseQuery = db.select().from(videos).orderBy(desc(videos.createdAt));
    if (channelId) {
      baseQuery = baseQuery.where(eq(videos.channelId, channelId)) as any;
    }

    const data = await baseQuery.limit(pageSize).offset(offset);
    const [totalResult] = await db.select({ total: count() }).from(videos);

    return NextResponse.json({ data, page, pageSize, total: totalResult.total });
  } catch (error) {
    logger.error("api/videos", "Failed to list videos", error);
    return NextResponse.json({ error: "Failed to list videos" }, { status: 500 });
  }
}
