function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

function optionalEnv(name: string, fallback: string): string {
  return process.env[name] || fallback;
}

export const config = {
  databaseUrl: requireEnv("DATABASE_URL"),
  s3: {
    endpoint: requireEnv("S3_ENDPOINT"),
    region: optionalEnv("S3_REGION", "auto"),
    bucket: optionalEnv("S3_BUCKET_NAME", "vidgen-assets"),
    accessKeyId: requireEnv("S3_ACCESS_KEY_ID"),
    secretAccessKey: requireEnv("S3_SECRET_ACCESS_KEY"),
  },
  queue: {
    region: optionalEnv("AWS_REGION", "us-east-1"),
    jobQueueUrl: requireEnv("SQS_JOB_QUEUE_URL"),
  },
  ai: {
    openaiKey: optionalEnv("OPENAI_API_KEY", ""),
    openaiModel: optionalEnv("OPENAI_MODEL", "gpt-4o-mini"),
    geminiKey: optionalEnv("GEMINI_API_KEY", ""),
    falKey: optionalEnv("FAL_KEY", ""),
  },
  logLevel: optionalEnv("LOG_LEVEL", "info"),
};

export function validateConfig() {
  const warnings: string[] = [];
  if (!config.ai.openaiKey) warnings.push("OPENAI_API_KEY not set");
  if (!config.ai.geminiKey) warnings.push("GEMINI_API_KEY not set");
  if (!config.ai.falKey) warnings.push("FAL_KEY not set");
  return warnings;
}
