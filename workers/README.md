# Video Processing Workers

Python-based job processing workers for video generation,
captioning, and post-processing.

## Setup

```bash
cd workers
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

## Job Types

- `video_generation` - Generate video from text prompt via FAL AI
- `demo_video_generation` - Same as above, for demo workflow
- `caption_generation` - Generate SRT captions using Whisper

## Running

```bash
python job_processor.py        # All job types
make docker-up                 # Docker with separate caption processor
```

## Post-Processing

The `post_processor.py` module handles:
- Thumbnail extraction and resizing
- Caption overlay (burn-in subtitles)
- Video metadata extraction

## Testing

```bash
python -m pytest tests/ -v
```
