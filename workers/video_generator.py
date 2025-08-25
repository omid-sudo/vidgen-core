import os
import fal_client
from dotenv import load_dotenv

load_dotenv()
fal_client.api_key = os.getenv("FAL_KEY")

def generate(prompt: str, duration: int = 4) -> str:
    """Generate a video from a text prompt using FAL AI."""
    result = fal_client.subscribe(
        "fal-ai/fast-svd-lcm",
        arguments={"prompt": prompt, "video_length": duration},
    )
    return result.get("video", {}).get("url", "")

if __name__ == "__main__":
    url = generate("A serene mountain lake at sunset")
    print(f"Generated: {url}")
