const API = process.env.API_URL || "http://localhost:3000";

const PROMPTS = [
  "A drone shot flying over snow-capped mountains at golden hour",
  "Abstract fluid art with vibrant colors morphing slowly",
  "A busy city street in Tokyo at night with neon lights",
  "Underwater coral reef with tropical fish swimming",
  "Time-lapse of clouds forming over a green valley",
];

async function generateBatch() {
  console.log(`Generating ${PROMPTS.length} videos...`);

  for (const [i, prompt] of PROMPTS.entries()) {
    try {
      const job = await fetch(`${API}/api/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "video_generation", payload: { prompt } }),
      }).then(r => r.json());
      console.log(`[${i + 1}/${PROMPTS.length}] Job created: ${job.id}`);
    } catch (error) {
      console.error(`[${i + 1}] Failed:`, error.message);
    }
  }
}

generateBatch().catch(console.error);
