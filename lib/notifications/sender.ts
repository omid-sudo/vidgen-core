import { sendPush } from "./firebase";
import { db } from "@/lib/db/drizzle";
import { notificationTokens } from "@/lib/db/schema";
import { eq, and, inArray } from "drizzle-orm";
import type { PushNotification, SendResult } from "./types";

export async function sendToUser(
  userId: string,
  notification: PushNotification
): Promise<SendResult> {
  const tokens = await db.select().from(notificationTokens)
    .where(and(
      eq(notificationTokens.userId, userId),
      eq(notificationTokens.active, true)
    ));

  let sent = 0;
  let failed = 0;
  const invalidTokens: string[] = [];

  for (const tokenRecord of tokens) {
    const success = await sendPush(
      tokenRecord.token, notification.title, notification.body, notification.data
    );
    if (success) {
      sent++;
    } else {
      failed++;
      invalidTokens.push(tokenRecord.id);
    }
  }

  if (invalidTokens.length > 0) {
    await db.update(notificationTokens)
      .set({ active: false })
      .where(inArray(notificationTokens.id, invalidTokens));
  }

  return { sent, failed, invalidTokens };
}

export async function sendBulk(
  userIds: string[],
  notification: PushNotification
): Promise<SendResult> {
  const results = await Promise.all(
    userIds.map(id => sendToUser(id, notification))
  );
  return {
    sent: results.reduce((s, r) => s + r.sent, 0),
    failed: results.reduce((s, r) => s + r.failed, 0),
    invalidTokens: results.flatMap(r => r.invalidTokens),
  };
}
