import { NextRequest, NextResponse } from "next/server";
import { runGenerationPipeline } from "@/lib/ai/pipeline";
import { createDemoVideo } from "@/lib/db/queries/demo";

export async function POST(request: NextRequest) {
  try {
    const { conceptId, description, provider, duration } = await request.json();
    if (!conceptId || !description) {
      return NextResponse.json(
        { error: "conceptId and description required" }, { status: 400 }
      );
    }

    const result = await runGenerationPipeline({
      description, provider, videoDuration: duration,
    });

    const video = await createDemoVideo({
      conceptId,
      prompt: result.concept.suggestedPrompt,
      videoUrl: result.videoUrl,
    });

    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/ideas/generate]", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
