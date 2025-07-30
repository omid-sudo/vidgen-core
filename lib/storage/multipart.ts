import {
  CreateMultipartUploadCommand,
  UploadPartCommand,
  CompleteMultipartUploadCommand,
} from "@aws-sdk/client-s3";
import { s3Client, BUCKET_NAME } from "./r2";

const PART_SIZE = 5 * 1024 * 1024; // 5MB

export async function multipartUpload(
  key: string,
  buffer: Buffer,
  contentType: string
): Promise<void> {
  if (buffer.length < PART_SIZE) {
    throw new Error("Use standard upload for files under 5MB");
  }

  const { UploadId } = await s3Client.send(
    new CreateMultipartUploadCommand({
      Bucket: BUCKET_NAME, Key: key, ContentType: contentType,
    })
  );

  const parts: { ETag: string; PartNumber: number }[] = [];
  const totalParts = Math.ceil(buffer.length / PART_SIZE);

  for (let i = 0; i < totalParts; i++) {
    const start = i * PART_SIZE;
    const end = Math.min(start + PART_SIZE, buffer.length);
    const { ETag } = await s3Client.send(
      new UploadPartCommand({
        Bucket: BUCKET_NAME, Key: key, UploadId,
        PartNumber: i + 1, Body: buffer.subarray(start, end),
      })
    );
    parts.push({ ETag: ETag!, PartNumber: i + 1 });
  }

  await s3Client.send(
    new CompleteMultipartUploadCommand({
      Bucket: BUCKET_NAME, Key: key, UploadId,
      MultipartUpload: { Parts: parts },
    })
  );
}
