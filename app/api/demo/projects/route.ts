import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { demoProjects } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const projects = await db.select().from(demoProjects)
      .orderBy(desc(demoProjects.createdAt));
    return NextResponse.json({ data: projects });
  } catch (error) {
    console.error("[GET /api/demo/projects]", error);
    return NextResponse.json({ error: "Failed to list projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description } = await request.json();
    if (!name?.trim()) {
      return NextResponse.json({ error: "name is required" }, { status: 400 });
    }

    const result = await db.insert(demoProjects)
      .values({ name: name.trim(), description }).returning();
    return NextResponse.json({ data: result[0] }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/demo/projects]", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
