import os
import subprocess
from PIL import Image

def generate_thumbnail(video_path: str, output_path: str, timestamp: str = "00:00:01"):
    """Extract a frame from video as thumbnail."""
    subprocess.run([
        "ffmpeg", "-i", video_path, "-ss", timestamp,
        "-vframes", "1", "-q:v", "2", output_path, "-y"
    ], check=True, capture_output=True)

def resize_thumbnail(input_path: str, output_path: str, size: tuple = (640, 360)):
    """Resize thumbnail to standard dimensions."""
    img = Image.open(input_path)
    img.thumbnail(size, Image.LANCZOS)
    img.save(output_path, "JPEG", quality=85)

def overlay_captions(video_path: str, srt_path: str, output_path: str):
    """Burn captions into video."""
    subprocess.run([
        "ffmpeg", "-i", video_path,
        "-vf", f"subtitles={srt_path}:force_style=\'FontSize=24\'",
        "-c:a", "copy", output_path, "-y"
    ], check=True, capture_output=True)

def get_video_duration(video_path: str) -> float:
    """Get video duration in seconds."""
    result = subprocess.run([
        "ffprobe", "-v", "quiet", "-show_entries", "format=duration",
        "-of", "csv=p=0", video_path
    ], capture_output=True, text=True)
    return float(result.stdout.strip()) if result.returncode == 0 else 0.0

def process_video(video_path: str, output_dir: str) -> dict:
    """Run full post-processing pipeline on a video."""
    os.makedirs(output_dir, exist_ok=True)
    base = os.path.splitext(os.path.basename(video_path))[0]

    thumb_path = os.path.join(output_dir, f"{base}_thumb.jpg")
    generate_thumbnail(video_path, thumb_path)
    resize_thumbnail(thumb_path, thumb_path)

    duration = get_video_duration(video_path)

    return {
        "thumbnailPath": thumb_path,
        "duration": duration,
        "processed": True,
    }
