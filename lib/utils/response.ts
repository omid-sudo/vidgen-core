import { NextResponse } from "next/server";

export function success<T>(data: T, status: number = 200) {
  return NextResponse.json({ data }, { status });
}

export function created<T>(data: T) {
  return success(data, 201);
}

export function error(message: string, status: number = 500, code?: string) {
  return NextResponse.json({ error: message, code }, { status });
}

export function notFound(resource: string) {
  return error(`${resource} not found`, 404, "NOT_FOUND");
}

export function badRequest(message: string) {
  return error(message, 400, "BAD_REQUEST");
}
