const API = process.env.API_URL || "http://localhost:3000";

async function run() {
  console.log("Running demo workflow...");

  const project = await fetch(`${API}/api/demo/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Demo Project", description: "Automated demo" }),
  }).then(r => r.json());
  console.log("Created project:", project.data?.id || project.id);

  const concept = await fetch(`${API}/api/demo/concepts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: project.data?.id || project.id,
      description: "A cinematic sunset over the ocean with gentle waves",
    }),
  }).then(r => r.json());
  console.log("Generated concept:", concept.title || concept.data?.title);

  console.log("Demo workflow complete.");
}

run().catch(console.error);
