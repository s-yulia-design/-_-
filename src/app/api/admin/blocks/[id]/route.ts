import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blockedPeriods } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const { id } = await params;
  const blockId = parseInt(id, 10);
  if (isNaN(blockId)) {
    return NextResponse.json({ error: "Неверный ID" }, { status: 400 });
  }

  await db.delete(blockedPeriods).where(eq(blockedPeriods.id, blockId));
  return NextResponse.json({ ok: true });
}
