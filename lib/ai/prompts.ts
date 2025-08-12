export const CONCEPT_GENERATION_PROMPT = `You are a creative video concept generator.
Given a project description, generate a compelling video concept with:
- A catchy title
- A brief description (2-3 sentences)
- A suggested prompt for video generation

Respond in JSON format: { "title": "...", "description": "...", "suggestedPrompt": "..." }`;

export const IDEA_BRAINSTORM_PROMPT = `You are a creative brainstorming assistant.
Generate 5 unique video ideas based on the given topic.
Each idea should have a title and brief description.

Respond in JSON format: { "ideas": [{ "title": "...", "description": "..." }] }`;

export function buildConceptPrompt(projectDescription: string): string {
  return `${CONCEPT_GENERATION_PROMPT}\n\nProject: ${projectDescription}`;
}

export function buildIdeaPrompt(topic: string): string {
  return `${IDEA_BRAINSTORM_PROMPT}\n\nTopic: ${topic}`;
}
