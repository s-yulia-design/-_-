import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validators";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const { id } = await params;
  const serviceId = parseInt(id, 10);
  if (isNaN(serviceId)) {
    return NextResponse.json({ error: "Неверный ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }

  const [updated] = await db
    .update(services)
    .set({
      name: parsed.data.name,
      durationMin: parsed.data.durationMin,
      price: parsed.data.price,
      description: parsed.data.description ?? null,
      isActive: parsed.data.isActive ?? true,
    })
    .where(eq(services.id, serviceId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Услуга не найдена" }, { status: 404 });
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const { id } = await params;
  const serviceId = parseInt(id, 10);
  if (isNaN(serviceId)) {
    return NextResponse.json({ error: "Неверный ID" }, { status: 400 });
  }

  await db.update(services).set({ isActive: false }).where(eq(services.id, serviceId));
  return NextResponse.json({ ok: true });
}
