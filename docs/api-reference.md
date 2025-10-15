# API Reference

## Videos

### GET /api/videos
List videos with pagination and optional channel filter.

**Query Parameters:**
- `page` (int, default: 1) - Page number
- `pageSize` (int, default: 20, max: 100) - Items per page
- `channelId` (uuid, optional) - Filter by channel

**Response:** `{ data: Video[], page, pageSize, total }`

### GET /api/videos/:id
Get a single video by ID.

### GET /api/videos/:id/feedback
Get feedback for a video.

### POST /api/videos/:id/feedback
Submit feedback (like/dislike/report).

**Body:** `{ type: "like"|"dislike"|"report", userId?, comment? }`

---

## Jobs

### GET /api/jobs
List jobs with pagination.

**Query Parameters:**
- `limit` (int, default: 50, max: 100)
- `offset` (int, default: 0)

### GET /api/jobs/:id
Get job status and details.

### POST /api/jobs
Create a new job and queue it for processing.

**Body:** `{ type: string, payload: object }`

Valid job types: `video_generation`, `demo_video_generation`,
`caption_generation`, `post_processing`

**Response:** `{ id, type, status: "pending", createdAt }`

---

## Channels

### GET /api/channels
List all channels ordered by sort order.

### GET /api/channels/:id
Get channel details.

### POST /api/channels
Create a channel.

**Body:** `{ name: string, description?: string, sortOrder?: number }`

---

## Demo Workflow

### POST /api/demo/projects
Create a demo project.

### GET /api/demo/concepts?projectId=...
List concepts for a project.

### POST /api/demo/concepts
Generate a concept using AI.

**Body:** `{ projectId, description, provider?: "openai"|"gemini" }`

### POST /api/demo/prompts
Generate a video prompt from a concept.

### POST /api/demo/ideas/generate
Full pipeline: generate concept + video, save to DB.

### POST /api/demo/workflows
End-to-end: create project + concept + video in one call.

### GET /api/demo/status
Dashboard stats (project/concept/video counts).

---

## Upload

### POST /api/upload
Upload a file (video or image). Uses multipart upload for files > 5MB.

**Body:** `multipart/form-data` with `file` field

**Limits:** Video max 500MB, Image max 10MB

### GET /api/upload/status?key=...
Check if an uploaded file exists in storage.

---

## Notifications

### POST /api/notifications/tokens
Register a push notification token.

**Body:** `{ userId, token, platform }`

### POST /api/notifications/send
Send a push notification to a user.

**Body:** `{ userId, title, body, data? }`

---

## Waitlist

### POST /api/waitlist
Join the waitlist.

**Body:** `{ email, name?, referralSource? }`

---

## Health

### GET /api/health
Health check with database connectivity test.

**Response:** `{ status: "healthy"|"degraded", checks: { database, api } }`
