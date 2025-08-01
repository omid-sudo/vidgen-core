import { NextRequest, NextResponse } from "next/server";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { s3Client, BUCKET_NAME } from "@/lib/storage/r2";

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key");
  if (!key) return NextResponse.json({ error: "Missing key param" }, { status: 400 });

  try {
    const head = await s3Client.send(
      new HeadObjectCommand({ Bucket: BUCKET_NAME, Key: key })
    );
    return NextResponse.json({
      exists: true,
      size: head.ContentLength,
      contentType: head.ContentType,
      lastModified: head.LastModified,
    });
  } catch {
    return NextResponse.json({ exists: false });
  }
}
