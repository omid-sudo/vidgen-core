import { NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { sql } from "drizzle-orm";

export async function GET() {
  const checks: Record<string, string> = {};

  try {
    await db.execute(sql`SELECT 1`);
    checks.database = "ok";
  } catch {
    checks.database = "error";
  }

  checks.api = "ok";
  const healthy = Object.values(checks).every(v => v === "ok");

  return NextResponse.json(
    { status: healthy ? "healthy" : "degraded", checks },
    { status: healthy ? 200 : 503 }
  );
}
