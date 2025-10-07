import { z } from "zod";

export const createUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(1, "Name cannot be empty").max(100).optional(),
});

export const createProjectSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
  title: z.string().min(1, "Title required").max(200, "Title too long"),
  description: z.string().max(2000).optional(),
});

export const createVideoIdeaSchema = z.object({
  projectId: z.string().uuid("Invalid project ID"),
  title: z.string().min(1, "Title required"),
  description: z.string().max(5000).optional(),
  prompt: z.string().max(10000).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
});
