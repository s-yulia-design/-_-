import { NextRequest, NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { blockedPeriods } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { blockedPeriodSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const blocks = await db
    .select()
    .from(blockedPeriods)
    .orderBy(desc(blockedPeriods.startAt));

  return NextResponse.json(blocks);
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const parsed = blockedPeriodSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }

  const [block] = await db
    .insert(blockedPeriods)
    .values({
      startAt: new Date(parsed.data.startAt).toISOString(),
      endAt: new Date(parsed.data.endAt).toISOString(),
      reason: parsed.data.reason ?? null,
    })
    .returning();

  return NextResponse.json(block);
}
