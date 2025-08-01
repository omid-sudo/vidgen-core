# vidgen-core

Backend API and video processing pipeline for an AI-powered video generation platform.

## Overview

vidgen-core provides the server-side infrastructure for generating, processing,
and serving AI-generated videos. Built with Next.js API routes, PostgreSQL,
and Python-based video processing workers.

## Project Structure

```
vidgen-core/
├── app/api/        # Next.js API routes
├── lib/
│   ├── db/         # Database schema, migrations, queries
│   ├── ai/         # AI provider integrations
│   ├── queue/      # SQS job queue
│   ├── storage/    # Object storage (S3/R2)
│   └── utils/      # Shared utilities
├── workers/        # Python video processing workers
└── scripts/        # Automation scripts
```

## Setup

1. Clone the repo
2. Copy `.env.example` to `.env` and fill in values
3. `npm install`
4. `npm run dev`

## Storage

Uses S3-compatible object storage (Cloudflare R2) for video and image assets.
Supports both standard and multipart uploads for large files. Pre-signed URLs
are generated for secure client-side downloads.

## Database

PostgreSQL with Drizzle ORM. Run migrations with `npm run db:push`.
Seed initial data with `npm run db:seed`.

## Status

Under active development.
