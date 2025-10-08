import { NextRequest, NextResponse } from "next/server";
import { uploadFile } from "@/lib/storage/upload";
import { multipartUpload } from "@/lib/storage/multipart";
import { validateVideoFile, validateImageFile } from "@/lib/validators/files";
import { logger } from "@/lib/utils/logger";
import { v4 as uuidv4 } from "uuid";

const MULTIPART_THRESHOLD = 5 * 1024 * 1024;
const MAX_FILE_SIZE = 500 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File exceeds 500MB limit" }, { status: 400 });
    }

    const { type: contentType, size } = file;
    const isVideo = contentType.startsWith("video/");

    const err = isVideo
      ? validateVideoFile(contentType, size)
      : validateImageFile(contentType, size);
    if (err) return NextResponse.json({ error: err }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const folder = isVideo ? "videos" : "images";
    const key = `${folder}/${uuidv4()}-${Date.now()}`;

    if (size > MULTIPART_THRESHOLD) {
      await multipartUpload(key, buffer, contentType);
    } else {
      await uploadFile(buffer, contentType, folder);
    }

    logger.info("api/upload", `Uploaded ${key} (${size} bytes)`);
    return NextResponse.json({ key, contentType, size }, { status: 201 });
  } catch (error) {
    logger.error("api/upload", "Upload failed", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
