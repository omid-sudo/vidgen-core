import { ReceiveMessageCommand, DeleteMessageCommand } from "@aws-sdk/client-sqs";
import { sqsClient, JOB_QUEUE_URL } from "./sqs";
import type { JobMessage } from "./types";

type MessageHandler = (body: JobMessage) => Promise<void>;

export async function pollQueue(handler: MessageHandler): Promise<void> {
  console.log("Starting queue consumer...");

  while (true) {
    try {
      const response = await sqsClient.send(new ReceiveMessageCommand({
        QueueUrl: JOB_QUEUE_URL,
        MaxNumberOfMessages: 1,
        WaitTimeSeconds: 20,
        VisibilityTimeout: 300,
      }));

      for (const message of response.Messages || []) {
        try {
          const body: JobMessage = JSON.parse(message.Body || "{}");
          if (!body.jobId) {
            console.warn("Skipping message with no jobId");
            continue;
          }
          await handler(body);
          await sqsClient.send(new DeleteMessageCommand({
            QueueUrl: JOB_QUEUE_URL,
            ReceiptHandle: message.ReceiptHandle!,
          }));
        } catch (error) {
          console.error(`Failed to process job ${message.MessageId}:`, error);
        }
      }
    } catch (error) {
      console.error("Queue polling error:", error);
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}
