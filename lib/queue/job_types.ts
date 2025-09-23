export const JOB_TYPES = {
  VIDEO_GENERATION: "video_generation",
  DEMO_VIDEO_GENERATION: "demo_video_generation",
  CAPTION_GENERATION: "caption_generation",
} as const;

export type JobType = typeof JOB_TYPES[keyof typeof JOB_TYPES];
