import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { notificationTokens } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { userId, token, platform } = await request.json();
    if (!userId || !token || !platform) {
      return NextResponse.json(
        { error: "userId, token, and platform required" }, { status: 400 }
      );
    }

    const existing = await db.select().from(notificationTokens)
      .where(and(
        eq(notificationTokens.userId, userId),
        eq(notificationTokens.token, token)
      )).limit(1);

    if (existing.length) {
      return NextResponse.json({ message: "Token already registered" });
    }

    const result = await db.insert(notificationTokens)
      .values({ userId, token, platform }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("[POST /api/notifications/tokens]", error);
    return NextResponse.json({ error: "Failed to register token" }, { status: 500 });
  }
}
