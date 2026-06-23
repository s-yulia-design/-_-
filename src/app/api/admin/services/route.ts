import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { services } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const allServices = await db.select().from(services);
  return NextResponse.json(allServices);
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const body = await request.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }

  const [service] = await db
    .insert(services)
    .values({
      name: parsed.data.name,
      durationMin: parsed.data.durationMin,
      price: parsed.data.price,
      description: parsed.data.description ?? null,
      isActive: parsed.data.isActive ?? true,
    })
    .returning();

  return NextResponse.json(service);
}
