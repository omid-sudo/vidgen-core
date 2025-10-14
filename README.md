# vidgen-core

Backend API and video processing pipeline for an AI-powered video generation platform.

## Architecture

- **API Server**: Next.js API routes (TypeScript) handling REST endpoints
- **Database**: PostgreSQL with Drizzle ORM for schema management
- **Queue**: AWS SQS for async job processing
- **Storage**: S3-compatible object storage (Cloudflare R2)
- **AI Providers**: OpenAI, Google Gemini, FAL AI for video generation
- **Workers**: Python-based job processors for video generation and captioning
- **Notifications**: Firebase Cloud Messaging for push notifications

## Project Structure

```
vidgen-core/
├── app/api/              # REST API endpoints
│   ├── videos/           # Video CRUD and feedback
│   ├── jobs/             # Job creation and status
│   ├── channels/         # Channel management
│   ├── demo/             # Demo workflow endpoints
│   ├── notifications/    # Push notification management
│   ├── cm/               # Content management
│   └── waitlist/         # Waitlist signup
├── lib/
│   ├── db/               # Schema, migrations, queries
│   ├── ai/               # AI provider integrations
│   ├── queue/            # SQS job queue
│   ├── storage/          # S3/R2 object storage
│   ├── notifications/    # Firebase push notifications
│   ├── validators/       # Zod validation schemas
│   ├── services/         # Business logic layer
│   ├── middleware/        # Error handling middleware
│   └── utils/            # Shared utilities
├── workers/              # Python video processing
│   ├── job_processor.py  # SQS consumer
│   ├── video_generator.py
│   ├── caption_generator.py
│   └── post_processor.py
└── scripts/              # Automation scripts
```

## Setup

### Prerequisites
- Node.js 20+
- Python 3.12+
- PostgreSQL 16+
- AWS account (SQS, S3)

### API Server

```bash
cp .env.example .env     # Fill in values
npm install
npm run db:push          # Run migrations
npm run db:seed          # Seed initial data
npm run dev              # Start dev server
```

### Workers

```bash
cd workers
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env     # Fill in values
python job_processor.py
```

### Docker (Full Stack)

```bash
docker-compose up --build
```

## API Documentation

See individual route files and [Demo API docs](app/api/demo/README.md).

## Scripts

See [Scripts README](scripts/README.md) for automation tools.
