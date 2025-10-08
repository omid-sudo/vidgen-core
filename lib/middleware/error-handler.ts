import { NextResponse } from "next/server";
import { AppError } from "@/lib/utils/errors";
import { logger } from "@/lib/utils/logger";

export function handleApiError(error: unknown, context: string): NextResponse {
  if (error instanceof AppError) {
    logger.warn(context, error.message, { code: error.code });
    return NextResponse.json(error.toJSON(), { status: error.statusCode });
  }

  logger.error(context, "Unhandled error", error);
  return NextResponse.json(
    { error: "Internal server error", code: "INTERNAL_ERROR" },
    { status: 500 }
  );
}
