const { ApiClient } = require("./utils/api_client");
const logger = require("./utils/logger");

const api = new ApiClient();

async function run() {
  logger.info(`Running demo workflow...`);

  const project = await api.post("/api/demo/projects", {
    name: `Demo ${new Date().toISOString().slice(0, 10)}`,
    description: "Automated demo workflow run",
  });
  const projectId = project.data?.id || project.id;
  logger.info(`Created project: ${projectId}`);

  const concept = await api.post("/api/demo/concepts", {
    projectId,
    description: "A cinematic sunset over the ocean with gentle waves",
  });
  logger.info(`Generated concept: ${concept.title || concept.data?.title}`);

  const prompt = await api.post("/api/demo/prompts", {
    conceptId: concept.id || concept.data?.id,
    description: concept.description || concept.data?.description,
  });
  logger.info(`Refined prompt: ${prompt.prompt?.slice(0, 80)}...`);

  logger.info("Demo workflow complete.");
}

run().catch(err => {
  logger.error("Workflow failed:", err.message);
  process.exit(1);
});
