import OpenAI from "openai";
import type { AIProvider, GenerateOptions } from "./types";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const openaiProvider: AIProvider = {
  name: "openai",
  async generateText(prompt: string, options?: GenerateOptions): Promise<string> {
    const model = options?.model || process.env.OPENAI_MODEL || "gpt-4o-mini";
    const response = await client.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
      max_tokens: options?.maxTokens || 1024,
      temperature: options?.temperature ?? 0.7,
    });
    return response.choices[0]?.message?.content || "";
  },
};
