import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { users, projects, videoIdeas, channels, videos } from "./schema";

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;
export type Project = InferSelectModel<typeof projects>;
export type NewProject = InferInsertModel<typeof projects>;
export type VideoIdea = InferSelectModel<typeof videoIdeas>;
export type Channel = InferSelectModel<typeof channels>;
export type Video = InferSelectModel<typeof videos>;
