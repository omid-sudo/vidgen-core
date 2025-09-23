import os
import json
import time
import boto3
import requests
from dotenv import load_dotenv
from config import AWS_REGION, SQS_QUEUE_URL, API_BASE_URL, validate
from video_generator import generate
from caption_generator import generate_captions, captions_to_srt
from post_processor import generate_thumbnail
from health_check import start_health_server
from utils import retry

load_dotenv()
validate()

sqs = boto3.client("sqs", region_name=AWS_REGION)

JOB_HANDLERS = {}

def job_handler(job_type):
    def decorator(fn):
        JOB_HANDLERS[job_type] = fn
        return fn
    return decorator

@retry(max_attempts=3, delay=1.0)
def update_job_status(job_id: str, status: str, **kwargs):
    payload = {"status": status, **kwargs}
    resp = requests.patch(f"{API_BASE_URL}/api/jobs/{job_id}", json=payload, timeout=10)
    resp.raise_for_status()

@job_handler("video_generation")
def handle_video_generation(job_id: str, payload: dict):
    prompt = payload.get("prompt", "")
    if not prompt:
        update_job_status(job_id, "failed", errorMessage="No prompt")
        return
    video_url = generate(prompt, duration=payload.get("duration", 4))
    if not video_url:
        raise ValueError("Empty video URL")
    update_job_status(job_id, "completed", resultUrl=video_url)

@job_handler("demo_video_generation")
def handle_demo_generation(job_id: str, payload: dict):
    handle_video_generation(job_id, payload)

@job_handler("caption_generation")
def handle_caption_generation(job_id: str, payload: dict):
    video_path = payload.get("videoPath", "")
    if not video_path:
        update_job_status(job_id, "failed", errorMessage="No video path")
        return
    captions = generate_captions(video_path)
    srt = captions_to_srt(captions)
    update_job_status(job_id, "completed", resultUrl="", metadata={"srt": srt})

def process_message(body: dict):
    job_id = body.get("jobId")
    if not job_id:
        print("Skipping message with no jobId")
        return

    job_type = body.get("type", "video_generation")
    handler = JOB_HANDLERS.get(job_type)

    if not handler:
        update_job_status(job_id, "failed", errorMessage=f"Unknown job type: {job_type}")
        return

    update_job_status(job_id, "processing")
    start = time.time()

    try:
        handler(job_id, body.get("payload", {}))
        elapsed = round(time.time() - start, 2)
        print(f"Job {job_id} ({job_type}) completed in {elapsed}s")
    except Exception as e:
        update_job_status(job_id, "failed", errorMessage=str(e))
        print(f"Job {job_id} failed: {e}")

def poll():
    print(f"Starting job processor (handlers: {list(JOB_HANDLERS.keys())})")
    start_health_server()
    while True:
        try:
            resp = sqs.receive_message(
                QueueUrl=SQS_QUEUE_URL, MaxNumberOfMessages=1,
                WaitTimeSeconds=20, VisibilityTimeout=600,
            )
            for msg in resp.get("Messages", []):
                body = json.loads(msg["Body"])
                process_message(body)
                sqs.delete_message(QueueUrl=SQS_QUEUE_URL, ReceiptHandle=msg["ReceiptHandle"])
        except KeyboardInterrupt:
            print("Shutting down...")
            break
        except Exception as e:
            print(f"Polling error: {e}")
            time.sleep(5)

if __name__ == "__main__":
    poll()
