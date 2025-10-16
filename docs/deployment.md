# Deployment Guide

## Prerequisites

- AWS account with SQS, ECS configured
- Cloudflare R2 bucket (or S3-compatible storage)
- PostgreSQL 16+ instance
- Firebase project for push notifications
- API keys: OpenAI, Google Gemini, FAL AI

## Environment Setup

Copy `.env.example` to `.env` and fill in all values.
See the env file for documentation on each variable.

## API Server

### Local Development
```bash
npm install
npm run db:push
npm run dev
```

### Production
```bash
npm run build
npm start
```

The API server runs on port 3000 by default.

## Workers

### Local
```bash
cd workers
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python job_processor.py
```

### Docker
```bash
cd workers
docker build -t vidgen-worker .
docker run --env-file .env vidgen-worker
```

### AWS ECS
1. Push Docker image to ECR
2. Create ECS task definition with environment variables
3. Configure service with desired count and auto-scaling
4. Ensure ECS tasks have SQS permissions via IAM role

## Database Migrations

```bash
npm run db:generate   # Generate migration from schema changes
npm run db:push       # Apply migrations to database
npm run db:seed       # Seed initial data
```

## Infrastructure Diagram

```mermaid
graph TB
    subgraph aws [AWS Cloud]
        ECS[ECS Workers]
        SQS[SQS Queue]
        ECR[ECR Registry]
    end

    subgraph cf [Cloudflare]
        R2[R2 Storage]
    end

    subgraph ext [External Services]
        OpenAI[OpenAI API]
        Gemini[Gemini API]
        FAL[FAL AI]
        FCM[Firebase CM]
    end

    Vercel[Vercel / Node.js Host] --> DB[(PostgreSQL)]
    Vercel --> R2
    Vercel --> SQS
    SQS --> ECS
    ECS --> FAL
    ECS --> R2
    ECS --> Vercel
    Vercel --> OpenAI
    Vercel --> Gemini
    Vercel --> FCM
```

## Monitoring

- API: Health check at `GET /api/health`
- Workers: HTTP health check on port 8080
- Jobs: Monitor via `GET /api/jobs?status=failed`
