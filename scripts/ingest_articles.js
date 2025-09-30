const API = process.env.API_URL || "http://localhost:3000";

const TOPICS = [
  "Latest advances in AI video generation",
  "How text-to-video models are changing content creation",
  "The future of automated video production",
];

async function ingestArticles() {
  console.log("Ingesting article topics...");

  for (const topic of TOPICS) {
    try {
      const result = await fetch(`${API}/api/cm/articles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      }).then(r => r.json());
      console.log(`Topic: "${topic}" -> Summary: ${result.summary?.slice(0, 80)}...`);
    } catch (error) {
      console.error(`Failed to process "${topic}":`, error.message);
    }
  }
}

ingestArticles().catch(console.error);
