import os
import subprocess

def generate_thumbnail(video_path: str, output_path: str, timestamp: str = "00:00:01"):
    """Extract a frame from video as thumbnail."""
    subprocess.run([
        "ffmpeg", "-i", video_path, "-ss", timestamp,
        "-vframes", "1", "-q:v", "2", output_path, "-y"
    ], check=True, capture_output=True)

def overlay_captions(video_path: str, srt_path: str, output_path: str):
    """Burn captions into video."""
    subprocess.run([
        "ffmpeg", "-i", video_path,
        "-vf", f"subtitles={srt_path}",
        "-c:a", "copy", output_path, "-y"
    ], check=True, capture_output=True)

def get_video_info(video_path: str) -> dict:
    """Get video metadata using ffprobe."""
    result = subprocess.run([
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", video_path
    ], capture_output=True, text=True)
    import json
    return json.loads(result.stdout) if result.returncode == 0 else {}
