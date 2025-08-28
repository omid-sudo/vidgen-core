import os
import json
import time
import boto3
import requests
from dotenv import load_dotenv
from config import AWS_REGION, SQS_QUEUE_URL, API_BASE_URL, MAX_RETRIES, validate
from video_generator import generate
from health_check import start_health_server
from utils import retry

load_dotenv()
validate()

sqs = boto3.client("sqs", region_name=AWS_REGION)

@retry(max_attempts=3, delay=1.0)
def update_job_status(job_id: str, status: str, **kwargs):
    payload = {"status": status, **kwargs}
    resp = requests.patch(
        f"{API_BASE_URL}/api/jobs/{job_id}",
        json=payload, timeout=10
    )
    resp.raise_for_status()

def process_message(body: dict):
    job_id = body.get("jobId")
    if not job_id:
        print("Message missing jobId, skipping")
        return

    job_type = body.get("type", "video_generation")
    payload = body.get("payload", {})
    prompt = payload.get("prompt", "")

    if not prompt:
        update_job_status(job_id, "failed", errorMessage="No prompt provided")
        return

    update_job_status(job_id, "processing")
    start_time = time.time()

    try:
        video_url = generate(prompt, duration=payload.get("duration", 4))
        if not video_url:
            raise ValueError("Video generation returned empty URL")

        elapsed = round(time.time() - start_time, 2)
        update_job_status(
            job_id, "completed",
            resultUrl=video_url,
            metadata={"processingTime": elapsed, "type": job_type}
        )
        print(f"Job {job_id} completed in {elapsed}s: {video_url}")
    except Exception as e:
        update_job_status(job_id, "failed", errorMessage=str(e))
        print(f"Job {job_id} failed: {e}")

def poll():
    print(f"Starting job processor (polling {SQS_QUEUE_URL})")
    start_health_server()
    while True:
        try:
            resp = sqs.receive_message(
                QueueUrl=SQS_QUEUE_URL,
                MaxNumberOfMessages=1,
                WaitTimeSeconds=20,
                VisibilityTimeout=600,
            )
            for msg in resp.get("Messages", []):
                body = json.loads(msg["Body"])
                process_message(body)
                sqs.delete_message(
                    QueueUrl=SQS_QUEUE_URL,
                    ReceiptHandle=msg["ReceiptHandle"],
                )
        except KeyboardInterrupt:
            print("Shutting down...")
            break
        except Exception as e:
            print(f"Polling error: {e}")
            time.sleep(5)

if __name__ == "__main__":
    poll()
