import * as fal from "fal-client";

fal.config({ credentials: process.env.FAL_KEY });

export interface VideoGenerationParams {
  prompt: string;
  duration?: number;
  aspectRatio?: string;
}

export async function generateVideo(params: VideoGenerationParams): Promise<string> {
  const result = await fal.subscribe("fal-ai/fast-svd-lcm", {
    input: {
      prompt: params.prompt,
      video_length: params.duration || 4,
      aspect_ratio: params.aspectRatio || "16:9",
    },
    logs: true,
  });

  return (result as any).video?.url || "";
}
