export const JOB_TYPES = {
  VIDEO_GENERATION: "video_generation",
  DEMO_VIDEO_GENERATION: "demo_video_generation",
  CAPTION_GENERATION: "caption_generation",
  POST_PROCESSING: "post_processing",
} as const;

export type JobType = typeof JOB_TYPES[keyof typeof JOB_TYPES];

export function isValidJobType(type: string): type is JobType {
  return Object.values(JOB_TYPES).includes(type as JobType);
}
