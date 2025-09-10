import { db } from "@/lib/db/drizzle";
import { feedback } from "@/lib/db/schema";
import { eq, count } from "drizzle-orm";

export async function getFeedbackForVideo(videoId: string) {
  return db.select().from(feedback).where(eq(feedback.videoId, videoId));
}

export async function getFeedbackCounts(videoId: string) {
  const all = await db.select().from(feedback).where(eq(feedback.videoId, videoId));
  return {
    likes: all.filter(f => f.type === "like").length,
    dislikes: all.filter(f => f.type === "dislike").length,
    reports: all.filter(f => f.type === "report").length,
  };
}
