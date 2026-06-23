import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { bookings, services } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const allBookings = await db
    .select({
      id: bookings.id,
      startAt: bookings.startAt,
      endAt: bookings.endAt,
      clientName: bookings.clientName,
      phone: bookings.phone,
      petName: bookings.petName,
      petBreed: bookings.petBreed,
      comment: bookings.comment,
      status: bookings.status,
      createdAt: bookings.createdAt,
      serviceName: services.name,
    })
    .from(bookings)
    .leftJoin(services, eq(bookings.serviceId, services.id))
    .orderBy(desc(bookings.startAt));

  return NextResponse.json(allBookings);
}
