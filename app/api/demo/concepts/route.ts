import { NextRequest, NextResponse } from "next/server";
import { openaiProvider } from "@/lib/ai/openai";
import { buildConceptPrompt } from "@/lib/ai/prompts";
import { generateConceptSchema } from "@/lib/validators/ai";
import { getDemoConceptsByProject, createDemoConcept } from "@/lib/db/queries/demo";

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");
    if (!projectId) {
      return NextResponse.json({ error: "projectId required" }, { status: 400 });
    }

    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "20");
    const concepts = await getDemoConceptsByProject(projectId);

    return NextResponse.json(concepts.slice(0, limit));
  } catch (error) {
    console.error("[GET /api/demo/concepts]", error);
    return NextResponse.json({ error: "Failed to list concepts" }, { status: 500 });
  }
}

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

    const saved = await createDemoConcept({
      projectId: parsed.data.projectId,
      title: concept.title,
      description: concept.description,
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/concepts]", error);
    return NextResponse.json({ error: "Concept generation failed" }, { status: 500 });
  }
}
