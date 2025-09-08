import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { channels } from "@/lib/db/schema";

export async function GET() {
  try {
    const data = await db.select().from(channels);
    return NextResponse.json(data);
  } catch (error) {
    console.error("[GET /channels]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await db.insert(channels).values(body).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("[POST /channels]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
