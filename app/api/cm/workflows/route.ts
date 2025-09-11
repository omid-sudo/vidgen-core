import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { jobs } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");
    let query = db.select().from(jobs).orderBy(desc(jobs.createdAt));

    if (status) {
      query = query.where(eq(jobs.status, status as any)) as any;
    }

    const data = await query.limit(50);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to list workflows" }, { status: 500 });
  }
}
