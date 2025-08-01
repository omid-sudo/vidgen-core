import { DeleteObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3Client, BUCKET_NAME } from "./r2";

export async function deleteFile(key: string): Promise<void> {
  await s3Client.send(
    new DeleteObjectCommand({ Bucket: BUCKET_NAME, Key: key })
  );
}

export async function listFiles(prefix: string, maxKeys: number = 100) {
  const result = await s3Client.send(
    new ListObjectsV2Command({
      Bucket: BUCKET_NAME, Prefix: prefix, MaxKeys: maxKeys,
    })
  );
  return result.Contents || [];
}
