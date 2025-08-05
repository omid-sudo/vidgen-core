import { SendMessageCommand } from "@aws-sdk/client-sqs";
import { sqsClient, JOB_QUEUE_URL } from "./sqs";

export async function sendJobToQueue(
  jobId: string,
  jobType: string,
  payload: Record<string, unknown>
): Promise<void> {
  const message = {
    jobId,
    type: jobType,
    payload,
    timestamp: new Date().toISOString(),
  };

  await sqsClient.send(new SendMessageCommand({
    QueueUrl: JOB_QUEUE_URL,
    MessageBody: JSON.stringify(message),
    MessageGroupId: jobType,
  }));
}
