import * as fal from "fal-client";

fal.config({ credentials: process.env.FAL_KEY });

export interface VideoGenerationParams {
  prompt: string;
  duration?: number;
  aspectRatio?: string;
  model?: string;
}

export interface VideoGenerationResult {
  videoUrl: string;
  requestId: string;
}

export async function generateVideo(
  params: VideoGenerationParams
): Promise<VideoGenerationResult> {
  const modelId = params.model || "fal-ai/fast-svd-lcm";

  const result = await fal.subscribe(modelId, {
    input: {
      prompt: params.prompt,
      video_length: params.duration || 4,
      aspect_ratio: params.aspectRatio || "16:9",
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS") {
        console.log(`[FAL] Job in progress: ${update.logs?.map(l => l.message).join(" ")}`);
      }
    },
  }) as any;

  return {
    videoUrl: result.video?.url || result.output?.url || "",
    requestId: result.request_id || "",
  };
}
