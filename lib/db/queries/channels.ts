import { db } from "@/lib/db/drizzle";
import { channels } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getAllChannels() {
  return db.select().from(channels).orderBy(asc(channels.sortOrder));
}

export async function getChannelById(id: string) {
  const result = await db.select().from(channels).where(eq(channels.id, id)).limit(1);
  return result[0] ?? null;
}
