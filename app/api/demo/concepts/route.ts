import { NextRequest, NextResponse } from "next/server";
import { openaiProvider } from "@/lib/ai/openai";
import { buildConceptPrompt } from "@/lib/ai/prompts";
import { generateConceptSchema } from "@/lib/validators/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = generateConceptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const prompt = buildConceptPrompt(parsed.data.description);
    const raw = await openaiProvider.generateText(prompt);
    const concept = JSON.parse(raw);

    return NextResponse.json(concept, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/concepts]", error);
    return NextResponse.json({ error: "Concept generation failed" }, { status: 500 });
  }
}
