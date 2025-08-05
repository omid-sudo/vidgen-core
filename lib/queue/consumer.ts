import { ReceiveMessageCommand, DeleteMessageCommand } from "@aws-sdk/client-sqs";
import { sqsClient, JOB_QUEUE_URL } from "./sqs";

type MessageHandler = (body: any) => Promise<void>;

export async function pollQueue(handler: MessageHandler): Promise<void> {
  console.log("Polling SQS queue...");

  while (true) {
    const response = await sqsClient.send(new ReceiveMessageCommand({
      QueueUrl: JOB_QUEUE_URL,
      MaxNumberOfMessages: 1,
      WaitTimeSeconds: 20,
    }));

    for (const message of response.Messages || []) {
      try {
        const body = JSON.parse(message.Body!);
        await handler(body);
        await sqsClient.send(new DeleteMessageCommand({
          QueueUrl: JOB_QUEUE_URL,
          ReceiptHandle: message.ReceiptHandle!,
        }));
      } catch (error) {
        console.error("Failed to process message:", error);
      }
    }
  }
}
