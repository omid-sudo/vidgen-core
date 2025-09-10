import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { feedback } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await db.select().from(feedback)
      .where(eq(feedback.videoId, params.id));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to get feedback" }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const result = await db.insert(feedback).values({
      videoId: params.id,
      type: body.type,
      userId: body.userId,
      comment: body.comment,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 });
  }
}
