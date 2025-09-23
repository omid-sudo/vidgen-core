import os
import json
import subprocess
from dotenv import load_dotenv

load_dotenv()

def extract_audio(video_path: str, audio_path: str):
    """Extract audio track from video using ffmpeg."""
    subprocess.run([
        "ffmpeg", "-i", video_path, "-vn", "-acodec", "pcm_s16le",
        "-ar", "16000", "-ac", "1", audio_path, "-y"
    ], check=True, capture_output=True)

def transcribe_audio(audio_path: str) -> list:
    """Transcribe audio using Whisper."""
    try:
        import whisper
        model = whisper.load_model("base")
        result = model.transcribe(audio_path)
        return [
            {"start": seg["start"], "end": seg["end"], "text": seg["text"].strip()}
            for seg in result["segments"]
        ]
    except ImportError:
        print("Whisper not available, using placeholder captions")
        return [{"start": 0.0, "end": 2.0, "text": "Caption unavailable"}]

def generate_captions(video_path: str) -> list:
    """Generate captions for a video file."""
    audio_path = video_path.rsplit(".", 1)[0] + ".wav"
    try:
        extract_audio(video_path, audio_path)
        captions = transcribe_audio(audio_path)
    finally:
        if os.path.exists(audio_path):
            os.remove(audio_path)
    return captions

def captions_to_srt(captions: list) -> str:
    """Convert caption list to SRT format."""
    lines = []
    for i, cap in enumerate(captions, 1):
        start = format_timestamp(cap["start"])
        end = format_timestamp(cap["end"])
        lines.append(f"{i}")
        lines.append(f"{start} --> {end}")
        lines.append(cap["text"])
        lines.append("")
    return "\n".join(lines)

def format_timestamp(seconds: float) -> str:
    h = int(seconds // 3600)
    m = int((seconds % 3600) // 60)
    s = int(seconds % 60)
    ms = int((seconds % 1) * 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
