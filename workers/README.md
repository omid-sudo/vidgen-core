# Video Processing Workers

Python-based job processing workers that consume SQS messages
and generate videos using FAL AI.

## Setup

```bash
cd workers
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # fill in values
```

## Running Locally

```bash
python job_processor.py
```

## Docker

```bash
docker-compose up --build
```

## Architecture

1. Job API creates a job record and sends SQS message
2. Worker polls SQS, picks up message
3. Worker calls FAL AI to generate video
4. Worker updates job status via API callback
