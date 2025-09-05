import { z } from "zod";

export const createDemoProjectSchema = z.object({
  name: z.string().min(1).max(200).transform(s => s.trim()),
  description: z.string().max(2000).optional(),
});

export const generateConceptSchema = z.object({
  projectId: z.string().uuid(),
  description: z.string().min(10).max(2000),
  provider: z.enum(["openai", "gemini"]).optional().default("openai"),
});

export const runWorkflowSchema = z.object({
  projectId: z.string().uuid(),
  description: z.string().min(10).max(2000),
  provider: z.enum(["openai", "gemini"]).optional(),
  async: z.boolean().optional().default(false),
});
