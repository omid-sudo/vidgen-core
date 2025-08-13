import { NextRequest, NextResponse } from "next/server";
import { openaiProvider } from "@/lib/ai/openai";
import { db } from "@/lib/db/drizzle";
import { videoIdeas } from "@/lib/db/schema";

export async function POST(request: NextRequest) {
  try {
    const { projectId, topic } = await request.json();
    if (!projectId || !topic) {
      return NextResponse.json({ error: "projectId and topic required" }, { status: 400 });
    }

    const prompt = `Generate a video idea about: ${topic}. Return JSON: {"title":"...","description":"...","prompt":"..."}`;
    const raw = await openaiProvider.generateText(prompt);
    const idea = JSON.parse(raw);

    const result = await db.insert(videoIdeas).values({
      projectId,
      title: idea.title,
      description: idea.description,
      prompt: idea.prompt,
    }).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/ideas/generate]", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
