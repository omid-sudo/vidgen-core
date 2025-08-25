import os
import json
import boto3
from dotenv import load_dotenv

load_dotenv()

sqs = boto3.client("sqs", region_name=os.getenv("AWS_REGION", "us-east-1"))
QUEUE_URL = os.getenv("SQS_QUEUE_URL")
API_BASE = os.getenv("API_BASE_URL", "http://localhost:3000")

def poll():
    print(f"Polling {QUEUE_URL}...")
    while True:
        resp = sqs.receive_message(
            QueueUrl=QUEUE_URL, MaxNumberOfMessages=1, WaitTimeSeconds=20
        )
        for msg in resp.get("Messages", []):
            body = json.loads(msg["Body"])
            print(f"Processing job: {body.get('jobId')}")
            # TODO: implement actual processing
            sqs.delete_message(QueueUrl=QUEUE_URL, ReceiptHandle=msg["ReceiptHandle"])

if __name__ == "__main__":
    poll()
