const API = process.env.API_URL || "http://localhost:3000";

async function processBatch(prompts, options = {}) {
  const concurrency = options.concurrency || 3;
  const results = [];

  for (let i = 0; i < prompts.length; i += concurrency) {
    const batch = prompts.slice(i, i + concurrency);
    const batchResults = await Promise.allSettled(
      batch.map(prompt =>
        fetch(`${API}/api/jobs`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "video_generation", payload: { prompt } }),
        }).then(r => r.json())
      )
    );

    for (const [j, result] of batchResults.entries()) {
      const idx = i + j + 1;
      if (result.status === "fulfilled") {
        console.log(`[${idx}/${prompts.length}] Created job: ${result.value.id}`);
        results.push(result.value);
      } else {
        console.error(`[${idx}/${prompts.length}] Failed: ${result.reason}`);
      }
    }
  }

  return results;
}

module.exports = { processBatch };
