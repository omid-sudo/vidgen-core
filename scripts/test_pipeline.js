const { ApiClient } = require("./utils/api_client");
const logger = require("./utils/logger");

async function testPipeline() {
  const api = new ApiClient();
  logger.info("Testing full pipeline...");

  const project = await api.post("/api/demo/projects", {
    name: "Pipeline Test",
    description: "Automated pipeline test",
  });
  logger.info(`Project created: ${project.data?.id || project.id}`);

  const status = await api.get("/api/demo/status");
  logger.info(`Dashboard status: ${JSON.stringify(status)}`);

  const channels = await api.get("/api/channels");
  logger.info(`Channels: ${JSON.stringify(channels).slice(0, 100)}`);

  const waitlistCount = await api.get("/api/waitlist").catch(() => ({ error: "N/A" }));
  logger.info(`Waitlist: ${JSON.stringify(waitlistCount)}`);

  logger.info("Pipeline test complete.");
}

testPipeline().catch(err => {
  logger.error("Test failed:", err.message);
  process.exit(1);
});
