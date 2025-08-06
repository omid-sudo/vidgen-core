export interface JobMessage {
  jobId: string;
  type: string;
  payload: Record<string, unknown>;
  timestamp: string;
}

export interface QueueConfig {
  queueUrl: string;
  region: string;
  maxMessages: number;
  waitTimeSeconds: number;
  visibilityTimeout: number;
}
