# Database Schema

## Entity Relationship

```mermaid
erDiagram
    users ||--o{ projects : owns
    projects ||--o{ video_ideas : contains
    channels ||--o{ videos : contains
    videos ||--o{ feedback : receives
    users ||--o{ notification_tokens : has
    demo_projects ||--o{ demo_concepts : contains
    demo_concepts ||--o{ demo_videos : generates

    users {
        uuid id PK
        text email UK
        text name
        text avatar_url
        timestamp created_at
    }

    projects {
        uuid id PK
        uuid user_id FK
        text title
        text description
        timestamp created_at
    }

    video_ideas {
        uuid id PK
        uuid project_id FK
        text title
        text description
        text prompt
        text status
    }

    channels {
        uuid id PK
        text name
        text description
        enum status
        int sort_order
    }

    videos {
        uuid id PK
        uuid channel_id FK
        text title
        text video_url
        text thumbnail_url
        int duration
        text status
    }

    jobs {
        uuid id PK
        text type
        enum status
        jsonb payload
        text result_url
        text error_message
        int attempts
    }

    feedback {
        uuid id PK
        uuid video_id FK
        uuid user_id FK
        enum type
        text comment
    }

    notification_tokens {
        uuid id PK
        uuid user_id FK
        text token
        text platform
        bool active
    }

    waitlist {
        uuid id PK
        text email UK
        text name
        text referral_source
    }
```

## Enums

- **channel_status**: active, inactive, archived
- **job_status**: pending, queued, processing, completed, failed
- **feedback_type**: like, dislike, report

## Indexes

- `idx_videos_channel_id` - Fast video lookup by channel
- `idx_videos_created_at` - Chronological video listing
- `idx_jobs_status` - Filter jobs by status
- `idx_jobs_type` - Filter jobs by type
- `idx_feedback_video_id` - Feedback lookup per video
- `idx_demo_concepts_project` - Concepts by project
- `idx_demo_videos_concept` - Videos by concept
- `idx_notification_tokens_user` - Tokens by user
