import { NextRequest, NextResponse } from "next/server";
import { openaiProvider } from "@/lib/ai/openai";
import { buildIdeaPrompt } from "@/lib/ai/prompts";
import { generateIdeasSchema } from "@/lib/validators/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = generateIdeasSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const prompt = buildIdeaPrompt(parsed.data.topic);
    const raw = await openaiProvider.generateText(prompt);
    const result = JSON.parse(raw);

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/demo/ideas]", error);
    return NextResponse.json({ error: "Idea generation failed" }, { status: 500 });
  }
}
