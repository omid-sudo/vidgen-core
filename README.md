# vidgen-core

Backend API and video processing pipeline for an AI-powered video generation platform.

## Architecture

- **API Server**: Next.js API routes (TypeScript)
- **Database**: PostgreSQL with Drizzle ORM
- **Queue**: AWS SQS for async job processing
- **Storage**: S3-compatible object storage (Cloudflare R2)
- **AI**: OpenAI, Google Gemini, FAL AI
- **Workers**: Python job processors (video generation, captioning)
- **Notifications**: Firebase Cloud Messaging

## Quick Start

```bash
cp .env.example .env && npm install && npm run db:push && npm run dev
```

See full setup instructions below.

## Project Structure

```
vidgen-core/
├── app/api/              # REST API endpoints
│   ├── videos/           # Video CRUD, feedback, signed URLs
│   ├── jobs/             # Job creation and status tracking
│   ├── channels/         # Channel management
│   ├── demo/             # Demo workflow (concepts, prompts, videos)
│   ├── notifications/    # Push tokens, send notifications
│   ├── cm/               # Content management, workflows
│   ├── upload/           # File upload with multipart support
│   ├── waitlist/         # Waitlist signup
│   └── health/           # Health check
├── lib/
│   ├── db/               # Schema, migrations, queries, types
│   ├── ai/               # AI providers, pipeline, prompts
│   ├── queue/            # SQS producer, consumer, retry
│   ├── storage/          # S3/R2 upload, presigned URLs, cleanup
│   ├── notifications/    # Firebase push notifications
│   ├── validators/       # Zod request validation
│   ├── services/         # Business logic (demo, content, notifications)
│   ├── middleware/        # Error handling
│   └── utils/            # Config, logger, errors, pagination
├── workers/              # Python video processing
└── scripts/              # Automation and tooling
```

## Setup

### Prerequisites

- Node.js 20+, Python 3.12+, PostgreSQL 16+
- AWS account (SQS), Cloudflare R2 or S3-compatible storage
- API keys: OpenAI, Google Gemini, FAL AI (optional)

### API Server

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

### Workers

```bash
cd workers && python -m venv venv && source venv/bin/activate
pip install -r requirements.txt && cp .env.example .env
python job_processor.py
```

### Docker

```bash
docker-compose up --build
```

## Documentation

- [Demo API](app/api/demo/README.md)
- [Scripts](scripts/README.md)
- [Workers](workers/README.md)
- [Contributing](CONTRIBUTING.md)
