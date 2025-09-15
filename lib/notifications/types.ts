export interface PushNotification {
  title: string;
  body: string;
  data?: Record<string, string>;
}

export interface NotificationTarget {
  userId: string;
  tokens: string[];
}

export interface SendResult {
  sent: number;
  failed: number;
  invalidTokens: string[];
}
