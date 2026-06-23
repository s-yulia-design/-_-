import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlots } from "@/lib/slots";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const serviceId = searchParams.get("serviceId");

  if (!date || !serviceId) {
    return NextResponse.json(
      { error: "Параметры date и serviceId обязательны" },
      { status: 400 },
    );
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Неверный формат даты" }, { status: 400 });
  }

  const id = parseInt(serviceId, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "Неверный serviceId" }, { status: 400 });
  }

  const slots = await getAvailableSlots(date, id);
  return NextResponse.json({ slots });
}
