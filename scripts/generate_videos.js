const { ApiClient } = require("./utils/api_client");
const { processBatch } = require("./batch_processor");
const logger = require("./utils/logger");

const PROMPTS = [
  "A drone shot flying over snow-capped mountains at golden hour",
  "Abstract fluid art with vibrant colors morphing slowly",
  "A busy city street in Tokyo at night with neon lights",
  "Underwater coral reef with tropical fish swimming",
  "Time-lapse of clouds forming over a green valley",
];

async function main() {
  const count = parseInt(process.argv[2] || String(PROMPTS.length));
  const prompts = PROMPTS.slice(0, count);

  logger.info(`Generating ${prompts.length} videos...`);
  const results = await processBatch(prompts, { concurrency: 2 });
  logger.info(`Created ${results.length} jobs.`);

  for (const job of results) {
    logger.info(`  Job ${job.id}: ${job.status}`);
  }
}

main().catch(err => {
  logger.error("Generation failed:", err.message);
  process.exit(1);
});
