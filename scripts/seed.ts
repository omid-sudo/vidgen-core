import { db } from "@/lib/db/drizzle";
import { users, channels } from "@/lib/db/schema";

async function seed() {
  console.log("Seeding database...");

  await db.insert(users).values([
    { email: "admin@vidgen.io", name: "Admin" },
    { email: "test@vidgen.io", name: "Test User" },
  ]).onConflictDoNothing();

  await db.insert(channels).values([
    { name: "Featured", description: "Featured videos", sortOrder: 1 },
    { name: "Trending", description: "Trending content", sortOrder: 2 },
    { name: "New", description: "Latest uploads", sortOrder: 3 },
  ]).onConflictDoNothing();

  console.log("Seeding complete.");
}

seed().catch(console.error);
