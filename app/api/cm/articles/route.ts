import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@/lib/ai/provider";

export async function POST(request: NextRequest) {
  try {
    const { url, topic } = await request.json();
    if (!url && !topic) {
      return NextResponse.json({ error: "url or topic required" }, { status: 400 });
    }

    const ai = getProvider();
    const prompt = topic
      ? `Write a brief article summary about: ${topic}`
      : `Summarize the key points from this content source: ${url}`;

    const summary = await ai.generateText(prompt);
    return NextResponse.json({ summary, source: url || topic });
  } catch (error) {
    console.error("[POST /api/cm/articles]", error);
    return NextResponse.json({ error: "Article processing failed" }, { status: 500 });
  }
}
