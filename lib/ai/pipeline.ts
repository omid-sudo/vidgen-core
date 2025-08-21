import { getProvider } from "./provider";
import { generateVideo, type VideoGenerationParams } from "./fal";
import { buildConceptPrompt } from "./prompts";
import type { ConceptResult } from "./types";

export interface PipelineInput {
  description: string;
  provider?: string;
  videoDuration?: number;
}

export interface PipelineResult {
  concept: ConceptResult;
  videoUrl: string;
}

export async function runGenerationPipeline(
  input: PipelineInput
): Promise<PipelineResult> {
  const ai = getProvider(input.provider);

  const conceptPrompt = buildConceptPrompt(input.description);
  const raw = await ai.generateText(conceptPrompt);
  const concept: ConceptResult = JSON.parse(raw);

  const video = await generateVideo({
    prompt: concept.suggestedPrompt,
    duration: input.videoDuration || 4,
  });

  return { concept, videoUrl: video.videoUrl };
}
