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

const MAX_RETRIES = 2;
const RETRY_DELAY = 3000;

async function withRetry<T>(fn: () => Promise<T>, retries = MAX_RETRIES): Promise<T> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) throw error;
      console.warn(`Attempt ${attempt + 1} failed, retrying in ${RETRY_DELAY}ms...`);
      await new Promise(r => setTimeout(r, RETRY_DELAY));
    }
  }
  throw new Error("Unreachable");
}

export async function runGenerationPipeline(
  input: PipelineInput
): Promise<PipelineResult> {
  const ai = getProvider(input.provider);

  const conceptPrompt = buildConceptPrompt(input.description);
  const raw = await withRetry(() => ai.generateText(conceptPrompt));

  let concept: ConceptResult;
  try {
    concept = JSON.parse(raw);
  } catch {
    throw new Error(`Failed to parse AI response as JSON: ${raw.slice(0, 200)}`);
  }

  const video = await withRetry(() => generateVideo({
    prompt: concept.suggestedPrompt,
    duration: input.videoDuration || 4,
  }));

  return { concept, videoUrl: video.videoUrl };
}
