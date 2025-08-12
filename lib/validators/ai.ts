import { z } from "zod";

export const generateConceptSchema = z.object({
  projectId: z.string().uuid(),
  description: z.string().min(10).max(2000),
  provider: z.enum(["openai", "gemini"]).optional().default("openai"),
});

export const generateIdeasSchema = z.object({
  topic: z.string().min(3).max(500),
  count: z.number().int().min(1).max(10).optional().default(5),
  provider: z.enum(["openai", "gemini"]).optional().default("openai"),
});
