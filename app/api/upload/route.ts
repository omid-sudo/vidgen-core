import { NextRequest, NextResponse } from "next/server";
import { uploadFile } from "@/lib/storage/upload";
import { validateVideoFile, validateImageFile } from "@/lib/validators/files";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const contentType = file.type;
    const size = file.size;
    const isVideo = contentType.startsWith("video/");

    const validationError = isVideo
      ? validateVideoFile(contentType, size)
      : validateImageFile(contentType, size);

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const key = await uploadFile(buffer, contentType, isVideo ? "videos" : "images");

    return NextResponse.json({ key, contentType, size }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/upload]", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
