const { ApiClient } = require("./utils/api_client");
const logger = require("./utils/logger");

const CHANNELS = [
  { name: "Featured", description: "Hand-picked featured videos", sortOrder: 1 },
  { name: "Trending", description: "Most popular content", sortOrder: 2 },
  { name: "Nature", description: "Nature and landscape videos", sortOrder: 3 },
  { name: "Abstract", description: "Abstract and artistic videos", sortOrder: 4 },
  { name: "Urban", description: "City and urban scenes", sortOrder: 5 },
];

async function seed() {
  const api = new ApiClient();
  logger.info(`Seeding ${CHANNELS.length} channels...`);

  for (const channel of CHANNELS) {
    try {
      const result = await api.post("/api/channels", channel);
      logger.info(`Created channel: ${result.name || channel.name}`);
    } catch (err) {
      logger.warn(`Failed to create "${channel.name}": ${err.message}`);
    }
  }
}

seed().catch(err => {
  logger.error("Seeding failed:", err.message);
  process.exit(1);
});
