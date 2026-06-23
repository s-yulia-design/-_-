import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { workingHours } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { workingHourSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const hours = await db.select().from(workingHours);
  return NextResponse.json(hours);
}

export async function PUT(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  if (!Array.isArray(body)) {
    return NextResponse.json({ error: "Ожидается массив" }, { status: 400 });
  }

  for (const item of body) {
    const parsed = workingHourSchema.safeParse(item);
    if (!parsed.success) {
      return NextResponse.json({ error: "Неверные данные расписания" }, { status: 400 });
    }
  }

  await db.delete(workingHours);
  await db.insert(workingHours).values(
    body.map((item: { dayOfWeek: number; startTime: string; endTime: string; isActive: boolean }) => ({
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime,
      isActive: item.isActive,
    })),
  );

  const hours = await db.select().from(workingHours);
  return NextResponse.json(hours);
}
