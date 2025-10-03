# Scripts

Automation and utility scripts for vidgen-core.

## Available Scripts

| Script | Description | Usage |
|--------|-------------|-------|
| `demo_workflow.js` | Full demo flow (project -> concept -> prompt) | `npm run script:demo` |
| `generate_videos.js` | Batch generate videos from prompts | `npm run script:generate` |
| `ingest_articles.js` | Import topics and generate summaries | `npm run script:ingest` |
| `seed_channels.js` | Seed default channels | `node scripts/seed_channels.js` |
| `batch_processor.js` | Shared batch processing with concurrency | (imported by other scripts) |
| `test_pipeline.js` | End-to-end pipeline test | `node scripts/test_pipeline.js` |
| `run_migrations.js` | Run Drizzle migrations | `npm run db:migrate` |

## Configuration

Set `API_URL` env var to target a different API server:

```bash
API_URL=https://api.prod.example.com node scripts/demo_workflow.js
```

## Utilities

- `utils/api_client.js` - Reusable API client wrapper
- `utils/logger.js` - Structured logging utility
- `config.js` - Centralized script configuration
