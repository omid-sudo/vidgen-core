import {
  ReceiveMessageCommand, DeleteMessageCommand,
  ChangeMessageVisibilityCommand,
} from "@aws-sdk/client-sqs";
import { sqsClient, JOB_QUEUE_URL } from "./sqs";
import { logger } from "@/lib/utils/logger";
import type { JobMessage } from "./types";

type MessageHandler = (body: JobMessage) => Promise<void>;

const VISIBILITY_TIMEOUT = 300;
const EXTEND_INTERVAL = 240;

export async function pollQueue(handler: MessageHandler): Promise<void> {
  logger.info("queue/consumer", "Starting queue consumer");

  while (true) {
    try {
      const response = await sqsClient.send(new ReceiveMessageCommand({
        QueueUrl: JOB_QUEUE_URL,
        MaxNumberOfMessages: 1,
        WaitTimeSeconds: 20,
        VisibilityTimeout: VISIBILITY_TIMEOUT,
      }));

      for (const message of response.Messages || []) {
        const handle = message.ReceiptHandle!;
        const extender = setInterval(async () => {
          await sqsClient.send(new ChangeMessageVisibilityCommand({
            QueueUrl: JOB_QUEUE_URL, ReceiptHandle: handle,
            VisibilityTimeout: VISIBILITY_TIMEOUT,
          }));
        }, EXTEND_INTERVAL * 1000);

        try {
          const body: JobMessage = JSON.parse(message.Body || "{}");
          if (!body.jobId) {
            logger.warn("queue/consumer", "Skipping message with no jobId");
            continue;
          }
          await handler(body);
          await sqsClient.send(new DeleteMessageCommand({
            QueueUrl: JOB_QUEUE_URL, ReceiptHandle: handle,
          }));
        } catch (error) {
          logger.error("queue/consumer", `Failed to process message ${message.MessageId}`, error);
        } finally {
          clearInterval(extender);
        }
      }
    } catch (error) {
      logger.error("queue/consumer", "Polling error, retrying in 5s", error);
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}
