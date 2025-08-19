import type { AIProvider } from "./types";
import { openaiProvider } from "./openai";
import { geminiProvider } from "./gemini";

const providers: Record<string, AIProvider> = {
  openai: openaiProvider,
  gemini: geminiProvider,
};

export function getProvider(name: string = "openai"): AIProvider {
  const provider = providers[name];
  if (!provider) {
    throw new Error(`Unknown AI provider: ${name}. Available: ${Object.keys(providers).join(", ")}`);
  }
  return provider;
}

export function listProviders(): string[] {
  return Object.keys(providers);
}
