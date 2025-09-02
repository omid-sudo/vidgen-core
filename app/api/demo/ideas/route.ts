import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { videoIdeas } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getProvider } from "@/lib/ai/provider";
import { buildIdeaPrompt } from "@/lib/ai/prompts";

export async function GET(request: NextRequest) {
  const projectId = request.nextUrl.searchParams.get("projectId");
  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }
  const ideas = await db.select().from(videoIdeas)
    .where(eq(videoIdeas.projectId, projectId))
    .orderBy(desc(videoIdeas.createdAt));
  return NextResponse.json(ideas);
}

export async function POST(request: NextRequest) {
  try {
    const { projectId, topic, provider: pName } = await request.json();
    if (!projectId || !topic) {
      return NextResponse.json({ error: "projectId and topic required" }, { status: 400 });
    }

    const ai = getProvider(pName);
    const raw = await ai.generateText(buildIdeaPrompt(topic));
    const parsed = JSON.parse(raw);

    const saved = [];
    for (const idea of parsed.ideas || []) {
      const result = await db.insert(videoIdeas).values({
        projectId, title: idea.title, description: idea.description,
      }).returning();
      saved.push(result[0]);
    }

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/ideas]", error);
    return NextResponse.json({ error: "Idea generation failed" }, { status: 500 });
  }
}
