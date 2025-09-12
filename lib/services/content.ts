import { db } from "@/lib/db/drizzle";
import { videos, channels } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getPresignedUrl } from "@/lib/storage/presigned";

export async function getVideoWithSignedUrl(videoId: string) {
  const [video] = await db.select().from(videos).where(eq(videos.id, videoId));
  if (!video || !video.videoUrl) return video;

  const signedUrl = await getPresignedUrl(video.videoUrl);
  return { ...video, signedVideoUrl: signedUrl };
}

export async function getChannelFeed(channelId: string, limit = 20) {
  const channelVideos = await db.select().from(videos)
    .where(eq(videos.channelId, channelId))
    .orderBy(desc(videos.createdAt))
    .limit(limit);

  return Promise.all(
    channelVideos.map(async (v) => ({
      ...v,
      signedVideoUrl: v.videoUrl ? await getPresignedUrl(v.videoUrl) : null,
    }))
  );
}
