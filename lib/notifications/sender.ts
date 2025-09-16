import { sendPush } from "./firebase";
import { db } from "@/lib/db/drizzle";
import { notificationTokens } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { PushNotification, SendResult } from "./types";

export async function sendToUser(
  userId: string,
  notification: PushNotification
): Promise<SendResult> {
  const tokens = await db.select().from(notificationTokens)
    .where(eq(notificationTokens.userId, userId));

  const activeTokens = tokens.filter(t => t.active);
  let sent = 0;
  let failed = 0;
  const invalidTokens: string[] = [];

  for (const tokenRecord of activeTokens) {
    const success = await sendPush(
      tokenRecord.token,
      notification.title,
      notification.body,
      notification.data
    );
    if (success) {
      sent++;
    } else {
      failed++;
      invalidTokens.push(tokenRecord.token);
    }
  }

  return { sent, failed, invalidTokens };
}
