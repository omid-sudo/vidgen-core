# Demo API

Endpoints for the demo video generation workflow.

## Endpoints

- `GET/POST /api/demo/projects` - Manage demo projects
- `GET/POST /api/demo/concepts?projectId=...` - Generate/list concepts
- `POST /api/demo/prompts` - Generate video prompts from concepts
- `POST /api/demo/ideas/generate` - Full pipeline: concept -> video
- `GET/POST /api/demo/videos` - List/create demo videos
- `GET /api/demo/videos/[id]` - Get video details
- `GET /api/demo/status` - Dashboard stats
- `GET /api/demo/status/[id]` - Video generation status

## Workflow

1. Create a project
2. Generate concepts for the project
3. Pick a concept, generate prompts
4. Generate video from prompt
5. Check status
