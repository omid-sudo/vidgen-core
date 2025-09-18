import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { waitlist } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { email, name, referralSource } = await request.json();
    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const existing = await db.select().from(waitlist)
      .where(eq(waitlist.email, email)).limit(1);
    if (existing.length) {
      return NextResponse.json({ message: "Already on waitlist" });
    }

    const result = await db.insert(waitlist)
      .values({ email, name, referralSource }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("[POST /api/waitlist]", error);
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}
