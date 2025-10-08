import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoConcepts } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getProvider } from "@/lib/ai/provider";
import { buildConceptPrompt } from "@/lib/ai/prompts";
import { logger } from "@/lib/utils/logger";

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");
    if (!projectId) {
      return NextResponse.json({ error: "projectId query parameter is required" }, { status: 400 });
    }

    const limit = Math.min(100, parseInt(request.nextUrl.searchParams.get("limit") || "20"));
    const offset = Math.max(0, parseInt(request.nextUrl.searchParams.get("offset") || "0"));

    const concepts = await db.select().from(demoConcepts)
      .where(eq(demoConcepts.projectId, projectId))
      .orderBy(desc(demoConcepts.createdAt))
      .limit(limit).offset(offset);

    return NextResponse.json({ data: concepts });
  } catch (error) {
    logger.error("api/demo/concepts", "Failed to list concepts", error);
    return NextResponse.json({ error: "Failed to list concepts" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { projectId, description, provider: providerName } = await request.json();
    if (!projectId || !description) {
      return NextResponse.json(
        { error: "Both projectId and description are required" }, { status: 400 }
      );
    }

    if (description.length < 10) {
      return NextResponse.json(
        { error: "Description must be at least 10 characters" }, { status: 400 }
      );
    }

    const ai = getProvider(providerName);
    const prompt = buildConceptPrompt(description);
    const raw = await ai.generateText(prompt);

    let concept;
    try {
      concept = JSON.parse(raw);
    } catch {
      logger.warn("api/demo/concepts", "AI returned non-JSON, using raw text");
      concept = { title: raw.slice(0, 100), description: raw };
    }

    const saved = await db.insert(demoConcepts).values({
      projectId, title: concept.title, description: concept.description,
    }).returning();

    return NextResponse.json({ data: saved[0] }, { status: 201 });
  } catch (error) {
    logger.error("api/demo/concepts", "Concept generation failed", error);
    return NextResponse.json({ error: "Concept generation failed" }, { status: 500 });
  }
}
