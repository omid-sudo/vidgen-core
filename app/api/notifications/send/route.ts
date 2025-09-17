import { NextRequest, NextResponse } from "next/server";
import { sendToUser } from "@/lib/notifications/sender";

export async function POST(request: NextRequest) {
  try {
    const { userId, title, body, data } = await request.json();
    if (!userId || !title || !body) {
      return NextResponse.json(
        { error: "userId, title, and body required" }, { status: 400 }
      );
    }

    const result = await sendToUser(userId, { title, body, data });
    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/notifications/send]", error);
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 });
  }
}
