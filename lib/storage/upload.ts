import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3Client, BUCKET_NAME } from "./r2";
import { v4 as uuidv4 } from "uuid";

export async function uploadFile(
  buffer: Buffer,
  contentType: string,
  folder: string = "uploads"
): Promise<string> {
  const key = `${folder}/${uuidv4()}-${Date.now()}`;

  await s3Client.send(new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  }));

  return key;
}
