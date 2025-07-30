import { S3Client } from "@aws-sdk/client-s3";

const region = process.env.S3_REGION || "auto";
const endpoint = process.env.S3_ENDPOINT;

if (!endpoint) {
  console.warn("S3_ENDPOINT not set, storage operations will fail");
}

export const s3Client = new S3Client({
  region,
  endpoint,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
  forcePathStyle: true,
});

export const BUCKET_NAME = process.env.S3_BUCKET_NAME || "vidgen-assets";
