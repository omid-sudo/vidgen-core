CREATE TYPE job_status AS ENUM ('pending', 'queued', 'processing', 'completed', 'failed');

CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL,
  status job_status NOT NULL DEFAULT 'pending',
  payload JSONB,
  result_url TEXT,
  error_message TEXT,
  attempts INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);
