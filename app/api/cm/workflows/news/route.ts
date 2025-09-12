import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@/lib/ai/provider";

export async function POST(request: NextRequest) {
  try {
    const { topic, count: articleCount } = await request.json();
    if (!topic) {
      return NextResponse.json({ error: "topic required" }, { status: 400 });
    }

    const ai = getProvider();
    const prompt = `Generate ${articleCount || 3} news-style video concepts about "${topic}". Return JSON array: [{"title":"...","summary":"...","videoPrompt":"..."}]`;
    const raw = await ai.generateText(prompt, { maxTokens: 2048 });

    return NextResponse.json({ concepts: JSON.parse(raw) });
  } catch (error) {
    console.error("[POST /api/cm/workflows/news]", error);
    return NextResponse.json({ error: "News workflow failed" }, { status: 500 });
  }
}
