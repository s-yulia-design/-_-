import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";

export async function GET() {
  const activeServices = await db
    .select()
    .from(services)
    .where(eq(services.isActive, true));

  return NextResponse.json(activeServices);
}
