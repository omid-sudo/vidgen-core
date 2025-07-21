CREATE TABLE IF NOT EXISTS video_ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  prompt TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT now() NOT NULL
);
