import { db } from "@/lib/db/drizzle";
import { channels, videos } from "@/lib/db/schema";
import { eq, asc, count } from "drizzle-orm";

export async function getAllChannels() {
  return db.select().from(channels).orderBy(asc(channels.sortOrder));
}

export async function getChannelById(id: string) {
  const result = await db.select().from(channels).where(eq(channels.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getChannelWithVideoCount(id: string) {
  const channel = await getChannelById(id);
  if (!channel) return null;

  const [videoCount] = await db.select({ count: count() })
    .from(videos).where(eq(videos.channelId, id));

  return { ...channel, videoCount: videoCount.count };
}
