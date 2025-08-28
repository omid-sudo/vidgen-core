import os
import fal_client
from dotenv import load_dotenv

load_dotenv()
fal_client.api_key = os.getenv("FAL_KEY")

DEFAULT_MODEL = "fal-ai/fast-svd-lcm"

def generate(prompt: str, duration: int = 4, model: str = None) -> str:
    """Generate a video from a text prompt using FAL AI."""
    model_id = model or os.getenv("FAL_MODEL", DEFAULT_MODEL)

    result = fal_client.subscribe(
        model_id,
        arguments={
            "prompt": prompt,
            "video_length": duration,
            "aspect_ratio": "16:9",
        },
    )

    video_url = result.get("video", {}).get("url", "")
    if not video_url:
        video_url = result.get("output", {}).get("url", "")

    return video_url

def generate_with_metadata(prompt: str, **kwargs) -> dict:
    """Generate video and return full metadata."""
    url = generate(prompt, **kwargs)
    return {
        "videoUrl": url,
        "prompt": prompt,
        "model": kwargs.get("model", DEFAULT_MODEL),
        "duration": kwargs.get("duration", 4),
    }
