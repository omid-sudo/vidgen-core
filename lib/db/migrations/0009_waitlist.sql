CREATE TABLE IF NOT EXISTS waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  referral_source TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL
);
