import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client, BUCKET_NAME } from "./r2";

const DEFAULT_EXPIRY = 7200; // 2 hours, was 1 hour but too short for large videos

export async function getDownloadUrl(
  key: string,
  expiresIn: number = DEFAULT_EXPIRY
): Promise<string> {
  const command = new GetObjectCommand({ Bucket: BUCKET_NAME, Key: key });
  return getSignedUrl(s3Client, command, { expiresIn });
}

export async function getUploadUrl(
  key: string,
  contentType: string,
  expiresIn: number = 900
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME, Key: key, ContentType: contentType,
  });
  return getSignedUrl(s3Client, command, { expiresIn });
}
