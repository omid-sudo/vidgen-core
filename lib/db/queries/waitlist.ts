import { db } from "@/lib/db/drizzle";
import { waitlist } from "@/lib/db/schema";
import { desc, count } from "drizzle-orm";

export async function getWaitlistEntries(limit = 100) {
  return db.select().from(waitlist).orderBy(desc(waitlist.createdAt)).limit(limit);
}

export async function getWaitlistCount() {
  const [result] = await db.select({ count: count() }).from(waitlist);
  return result.count;
}
