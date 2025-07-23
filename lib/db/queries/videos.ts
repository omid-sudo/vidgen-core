import { db } from "@/lib/db/drizzle";
import { videos } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getVideosByChannel(channelId: string) {
  return db.select().from(videos)
    .where(eq(videos.channelId, channelId))
    .orderBy(desc(videos.createdAt));
}

export async function getVideoById(id: string) {
  const result = await db.select().from(videos).where(eq(videos.id, id)).limit(1);
  return result[0] ?? null;
}
