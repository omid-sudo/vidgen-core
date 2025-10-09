
CREATE INDEX IF NOT EXISTS idx_videos_channel_id ON videos(channel_id);
CREATE INDEX IF NOT EXISTS idx_videos_created_at ON videos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_type ON jobs(type);
CREATE INDEX IF NOT EXISTS idx_feedback_video_id ON feedback(video_id);
CREATE INDEX IF NOT EXISTS idx_demo_concepts_project ON demo_concepts(project_id);
CREATE INDEX IF NOT EXISTS idx_demo_videos_concept ON demo_videos(concept_id);
CREATE INDEX IF NOT EXISTS idx_notification_tokens_user ON notification_tokens(user_id);
