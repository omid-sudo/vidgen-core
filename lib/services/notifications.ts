import { sendToUser, sendBulk } from "@/lib/notifications/sender";

export async function notifyVideoComplete(userId: string, videoTitle: string) {
  return sendToUser(userId, {
    title: "Video Ready!",
    body: `Your video "${videoTitle}" has finished processing.`,
    data: { type: "video_complete" },
  });
}

export async function notifyNewContent(userIds: string[], channelName: string) {
  return sendBulk(userIds, {
    title: "New Content",
    body: `New videos available in ${channelName}.`,
    data: { type: "new_content" },
  });
}
