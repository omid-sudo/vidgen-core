const API = process.env.API_URL || "http://localhost:3000";

async function callApi(path, method = "GET", body = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) opts.body = JSON.stringify(body);
  const resp = await fetch(`${API}${path}`, opts);
  if (!resp.ok) throw new Error(`${method} ${path}: ${resp.status}`);
  return resp.json();
}

async function run() {
  console.log(`Running demo workflow against ${API}...\n`);

  const project = await callApi("/api/demo/projects", "POST", {
    name: `Demo ${new Date().toISOString().slice(0, 10)}`,
    description: "Automated demo workflow run",
  });
  const projectId = project.data?.id || project.id;
  console.log(`1. Created project: ${projectId}`);

  const concept = await callApi("/api/demo/concepts", "POST", {
    projectId,
    description: "A cinematic sunset over the ocean with gentle waves",
  });
  console.log(`2. Generated concept: ${concept.title || concept.data?.title}`);

  const prompt = await callApi("/api/demo/prompts", "POST", {
    conceptId: concept.id || concept.data?.id,
    description: concept.description || concept.data?.description,
  });
  console.log(`3. Refined prompt: ${prompt.prompt?.slice(0, 80)}...`);

  console.log("\nDemo workflow complete.");
}

run().catch(err => {
  console.error("Workflow failed:", err.message);
  process.exit(1);
});
