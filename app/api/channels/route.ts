import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { channels } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { logger } from "@/lib/utils/logger";

export async function GET() {
  try {
    const data = await db.select().from(channels).orderBy(asc(channels.sortOrder));
    return NextResponse.json(data);
  } catch (error) {
    logger.error("api/channels", "Failed to list channels", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, sortOrder } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "Channel name is required" }, { status: 400 });
    }

    const result = await db.insert(channels).values({
      name: name.trim(), description, sortOrder: sortOrder || 0,
    }).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    logger.error("api/channels", "Failed to create channel", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
