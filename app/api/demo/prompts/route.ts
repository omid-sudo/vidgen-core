import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@/lib/ai/provider";

export async function POST(request: NextRequest) {
  try {
    const { conceptId, description, provider: providerName } = await request.json();
    if (!description) {
      return NextResponse.json({ error: "description required" }, { status: 400 });
    }

    const ai = getProvider(providerName);
    const systemPrompt = "Create a detailed video generation prompt for the following concept. Be vivid and specific about visual elements, camera movement, and mood. Return only the prompt text.";
    const result = await ai.generateText(`${systemPrompt}\n\nConcept: ${description}`);

    return NextResponse.json({
      conceptId, prompt: result.trim(), provider: ai.name,
    });
  } catch (error) {
    console.error("[POST /api/demo/prompts]", error);
    return NextResponse.json({ error: "Prompt generation failed" }, { status: 500 });
  }
}
