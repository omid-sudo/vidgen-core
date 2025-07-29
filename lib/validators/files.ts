const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB
const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

export function validateVideoFile(contentType: string, size: number): string | null {
  if (!ALLOWED_VIDEO_TYPES.includes(contentType)) {
    return `Invalid video type: ${contentType}. Allowed: ${ALLOWED_VIDEO_TYPES.join(", ")}`;
  }
  if (size > MAX_VIDEO_SIZE) return "Video file exceeds 500MB limit";
  return null;
}

export function validateImageFile(contentType: string, size: number): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(contentType)) {
    return `Invalid image type: ${contentType}`;
  }
  if (size > MAX_IMAGE_SIZE) return "Image file exceeds 10MB limit";
  return null;
}
