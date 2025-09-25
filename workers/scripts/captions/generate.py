"""Standalone script to generate captions for a video file."""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from caption_generator import generate_captions, captions_to_srt

def main():
    if len(sys.argv) < 2:
        print("Usage: python generate.py <video_path> [output.srt]")
        sys.exit(1)

    video_path = sys.argv[1]
    output_path = sys.argv[2] if len(sys.argv) > 2 else video_path.rsplit(".", 1)[0] + ".srt"

    print(f"Generating captions for {video_path}...")
    captions = generate_captions(video_path)
    srt = captions_to_srt(captions)

    with open(output_path, "w") as f:
        f.write(srt)
    print(f"Captions written to {output_path} ({len(captions)} segments)")

if __name__ == "__main__":
    main()
