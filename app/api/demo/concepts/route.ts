import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoConcepts } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getProvider } from "@/lib/ai/provider";
import { buildConceptPrompt } from "@/lib/ai/prompts";

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");
    if (!projectId) {
      return NextResponse.json({ error: "projectId required" }, { status: 400 });
    }

    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "20");
    const offset = parseInt(request.nextUrl.searchParams.get("offset") || "0");

    const concepts = await db.select().from(demoConcepts)
      .where(eq(demoConcepts.projectId, projectId))
      .orderBy(desc(demoConcepts.createdAt))
      .limit(limit).offset(offset);

    return NextResponse.json(concepts);
  } catch (error) {
    console.error("[GET /api/demo/concepts]", error);
    return NextResponse.json({ error: "Failed to list concepts" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { projectId, description, provider: providerName } = await request.json();
    if (!projectId || !description) {
      return NextResponse.json(
        { error: "projectId and description required" }, { status: 400 }
      );
    }

    const ai = getProvider(providerName);
    const prompt = buildConceptPrompt(description);
    const raw = await ai.generateText(prompt);
    const concept = JSON.parse(raw);

    const saved = await db.insert(demoConcepts).values({
      projectId, title: concept.title, description: concept.description,
    }).returning();

    return NextResponse.json(saved[0], { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/concepts]", error);
    return NextResponse.json({ error: "Concept generation failed" }, { status: 500 });
  }
}
