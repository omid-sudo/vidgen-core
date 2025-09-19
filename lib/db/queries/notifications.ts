import { db } from "@/lib/db/drizzle";
import { notificationTokens } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function getTokensByUser(userId: string) {
  return db.select().from(notificationTokens)
    .where(and(
      eq(notificationTokens.userId, userId),
      eq(notificationTokens.active, true)
    ));
}

export async function deactivateToken(tokenId: string) {
  return db.update(notificationTokens)
    .set({ active: false })
    .where(eq(notificationTokens.id, tokenId));
}
