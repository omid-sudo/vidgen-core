import { getProvider } from "./provider";
import { generateVideo } from "./fal";
import { buildConceptPrompt } from "./prompts";
import { logger } from "@/lib/utils/logger";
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

async function withRetry<T>(label: string, fn: () => Promise<T>, retries = MAX_RETRIES): Promise<T> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) throw error;
      logger.warn("ai/pipeline", `${label} attempt ${attempt + 1} failed, retrying...`);
      await new Promise(r => setTimeout(r, RETRY_DELAY));
    }
  }
  throw new Error("Unreachable");
}

export async function runGenerationPipeline(
  input: PipelineInput
): Promise<PipelineResult> {
  const ai = getProvider(input.provider);
  logger.info("ai/pipeline", `Starting pipeline with ${ai.name} provider`);

  const conceptPrompt = buildConceptPrompt(input.description);
  const raw = await withRetry("concept generation", () => ai.generateText(conceptPrompt));

  let concept: ConceptResult;
  try {
    concept = JSON.parse(raw);
  } catch {
    throw new Error(`Failed to parse AI response as JSON: ${raw.slice(0, 200)}`);
  }

  logger.info("ai/pipeline", `Concept generated: ${concept.title}`);

  const video = await withRetry("video generation", () => generateVideo({
    prompt: concept.suggestedPrompt,
    duration: input.videoDuration || 4,
  }));

  logger.info("ai/pipeline", `Video generated: ${video.videoUrl.slice(0, 60)}...`);
  return { concept, videoUrl: video.videoUrl };
}
