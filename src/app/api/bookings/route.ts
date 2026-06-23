import { NextRequest, NextResponse } from "next/server";
import { addMinutes } from "date-fns";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { bookings, services } from "@/db/schema";
import { getAvailableSlots } from "@/lib/slots";
import { sendBookingNotification } from "@/lib/telegram";
import { createBookingSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Неверные данные" },
        { status: 400 },
      );
    }

    const data = parsed.data;

    if (data.website) {
      return NextResponse.json({ error: "Spam detected" }, { status: 400 });
    }

    const service = await db.query.services.findFirst({
      where: and(eq(services.id, data.serviceId), eq(services.isActive, true)),
    });

    if (!service) {
      return NextResponse.json({ error: "Услуга не найдена" }, { status: 404 });
    }

    const startAt = new Date(data.startAt);
    const endAt = addMinutes(startAt, service.durationMin);
    const dateStr = startAt.toISOString().slice(0, 10);

    const availableSlots = await getAvailableSlots(dateStr, data.serviceId);
    const slotIso = startAt.toISOString();

    if (!availableSlots.includes(slotIso)) {
      const matched = availableSlots.find(
        (s) => Math.abs(new Date(s).getTime() - startAt.getTime()) < 60000,
      );
      if (!matched) {
        return NextResponse.json(
          { error: "Выбранное время уже занято. Выберите другой слот." },
          { status: 409 },
        );
      }
    }

    const conflicting = await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.startAt, slotIso),
          ne(bookings.status, "cancelled"),
        ),
      )
      .limit(1);

    if (conflicting.length > 0) {
      return NextResponse.json(
        { error: "Выбранное время уже занято. Выберите другой слот." },
        { status: 409 },
      );
    }

    const [booking] = await db
      .insert(bookings)
      .values({
        serviceId: data.serviceId,
        startAt: slotIso,
        endAt: endAt.toISOString(),
        clientName: data.clientName,
        phone: data.phone,
        petName: data.petName,
        petBreed: data.petBreed ?? null,
        comment: data.comment ?? null,
        status: "pending",
        createdAt: new Date().toISOString(),
      })
      .returning();

    await sendBookingNotification({
      serviceName: service.name,
      durationMin: service.durationMin,
      startAt: slotIso,
      clientName: data.clientName,
      phone: data.phone,
      petName: data.petName,
      petBreed: data.petBreed,
      comment: data.comment,
    });

    return NextResponse.json({
      booking: {
        id: booking.id,
        serviceName: service.name,
        startAt: booking.startAt,
        clientName: booking.clientName,
        phone: booking.phone,
        petName: booking.petName,
      },
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
}
