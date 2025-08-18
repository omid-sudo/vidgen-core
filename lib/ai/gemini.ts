import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIProvider, GenerateOptions } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiProvider: AIProvider = {
  name: "gemini",
  async generateText(prompt: string, options?: GenerateOptions): Promise<string> {
    const model = genAI.getGenerativeModel({
      model: options?.model || "gemini-1.5-flash",
    });

    const result = await model.generateContent(prompt);
    return result.response.text();
  },
};
