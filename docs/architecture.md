# Architecture

## System Overview

vidgen-core is a video generation platform backend consisting of four main components:

```mermaid
graph TB
    Client[API Clients] --> API[Next.js API Server]
    API --> DB[(PostgreSQL)]
    API --> S3[S3/R2 Storage]
    API --> SQS[SQS Job Queue]
    SQS --> Worker[Python Workers]
    Worker --> FAL[FAL AI]
    Worker --> API
    API --> Firebase[Firebase CM]
```

## Component Details

### API Server (Next.js)
- Handles all HTTP requests via Next.js API routes
- Validates input with Zod schemas
- Manages database operations through Drizzle ORM
- Produces SQS messages for async video generation
- Generates pre-signed URLs for secure file access

### Database (PostgreSQL)
- Managed with Drizzle ORM and typed schema
- Tables: users, projects, video_ideas, channels, videos, jobs,
  demo_projects, demo_concepts, demo_videos, feedback,
  notification_tokens, waitlist
- Migrations tracked in `lib/db/migrations/`

### Object Storage (S3/R2)
- Cloudflare R2 (S3-compatible) for video and image assets
- Supports standard and multipart upload for large files
- Pre-signed URLs for time-limited secure access
- Automatic cleanup utilities for orphaned files

### Job Queue (SQS)
- AWS SQS for reliable async message delivery
- Visibility timeout extension for long-running jobs
- Retry logic with exponential backoff (max 3 attempts)
- Job types: video_generation, caption_generation, post_processing

### Python Workers
- Long-running SQS consumers deployed in Docker containers
- Handler registry pattern for multiple job types
- FAL AI integration for text-to-video generation
- Whisper-based caption generation with SRT output
- Video post-processing: thumbnails, caption overlay

### Notifications (Firebase)
- Firebase Cloud Messaging for push notifications
- Token management with automatic deactivation of expired tokens
- Batch sending support for broadcasting

## Data Flow: Video Generation

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API Server
    participant D as Database
    participant Q as SQS Queue
    participant W as Worker
    participant F as FAL AI
    participant S as Storage

    C->>A: POST /api/jobs {type, prompt}
    A->>D: Insert job (status: pending)
    A->>Q: Send SQS message
    A->>C: 201 {jobId, status: pending}
    Q->>W: Receive message
    W->>D: Update job (status: processing)
    W->>F: Generate video from prompt
    F->>W: Video URL
    W->>S: Upload video
    W->>D: Update job (status: completed, resultUrl)
    C->>A: GET /api/jobs/:id
    A->>D: Query job
    A->>C: {status: completed, resultUrl}
```

## Deployment

Workers are containerized with Docker and deployed to AWS ECS.
The API server runs as a Next.js application.
PostgreSQL is hosted on a managed service.
SQS and R2 are cloud-managed services.
