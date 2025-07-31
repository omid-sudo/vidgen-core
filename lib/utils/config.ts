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
  },
};
