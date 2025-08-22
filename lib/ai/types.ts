export interface AIProvider {
  name: string;
  generateText(prompt: string, options?: GenerateOptions): Promise<string>;
}

export interface GenerateOptions {
  maxTokens?: number;
  temperature?: number;
  model?: string;
}

export interface ConceptResult {
  title: string;
  description: string;
  suggestedPrompt: string;
}

export interface IdeaGenerationResult {
  ideas: Array<{ title: string; description: string }>;
}

export interface PipelineStageResult {
  stage: string;
  success: boolean;
  duration: number;
  output?: unknown;
  error?: string;
}
