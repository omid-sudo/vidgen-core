CREATE TYPE feedback_type AS ENUM ('like', 'dislike', 'report');

CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id UUID NOT NULL,
  user_id UUID,
  type feedback_type NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL
);
