import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoConcepts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const row = await db.select().from(demoConcepts)
      .where(eq(demoConcepts.id, params.id)).limit(1);
    if (!row.length) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(row[0]);
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
