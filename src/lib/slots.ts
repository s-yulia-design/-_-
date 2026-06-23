import { addMinutes, parse, isBefore, isAfter, startOfDay, endOfDay } from "date-fns";
import { and, eq, ne, gte, lte } from "drizzle-orm";
import { db } from "@/db";
import {
  bookings,
  workingHours,
  blockedPeriods,
  adminSettings,
  services,
} from "@/db/schema";

function parseTimeOnDate(dateStr: string, time: string): Date {
  const base = parse(dateStr, "yyyy-MM-dd", new Date());
  const [hours, minutes] = time.split(":").map(Number);
  base.setHours(hours, minutes, 0, 0);
  return base;
}

async function getSlotBufferMin(): Promise<number> {
  const setting = await db.query.adminSettings.findFirst({
    where: eq(adminSettings.key, "slot_buffer_min"),
  });
  return setting ? parseInt(setting.value, 10) : 15;
}

function overlaps(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date): boolean {
  return isBefore(aStart, bEnd) && isAfter(aEnd, bStart);
}

export async function getAvailableSlots(dateStr: string, serviceId: number) {
  const service = await db.query.services.findFirst({
    where: and(eq(services.id, serviceId), eq(services.isActive, true)),
  });

  if (!service) {
    return [];
  }

  const date = parse(dateStr, "yyyy-MM-dd", new Date());
  const dayOfWeek = date.getDay();

  const daySchedule = await db.query.workingHours.findFirst({
    where: and(
      eq(workingHours.dayOfWeek, dayOfWeek),
      eq(workingHours.isActive, true),
    ),
  });

  if (!daySchedule) {
    return [];
  }

  const bufferMin = await getSlotBufferMin();
  const duration = service.durationMin;
  const stepMin = 30;

  const dayStart = parseTimeOnDate(dateStr, daySchedule.startTime);
  const dayEnd = parseTimeOnDate(dateStr, daySchedule.endTime);

  const dayStartIso = startOfDay(date).toISOString();
  const dayEndIso = endOfDay(date).toISOString();

  const dayBookings = await db
    .select()
    .from(bookings)
    .where(
      and(
        ne(bookings.status, "cancelled"),
        gte(bookings.startAt, dayStartIso),
        lte(bookings.startAt, dayEndIso),
      ),
    );

  const dayBlocks = await db
    .select()
    .from(blockedPeriods)
    .where(
      and(
        lte(blockedPeriods.startAt, dayEndIso),
        gte(blockedPeriods.endAt, dayStartIso),
      ),
    );

  const slots: string[] = [];
  let cursor = dayStart;
  const now = new Date();

  while (isBefore(cursor, dayEnd)) {
    const slotEnd = addMinutes(cursor, duration);
    if (isAfter(slotEnd, dayEnd)) break;

    const bufferedStart = addMinutes(cursor, -bufferMin);
    const bufferedEnd = addMinutes(slotEnd, bufferMin);

    const isPast = isBefore(cursor, now);
    const hasBookingConflict = dayBookings.some((b) => {
      const bStart = new Date(b.startAt);
      const bEnd = new Date(b.endAt);
      return overlaps(bufferedStart, bufferedEnd, bStart, bEnd);
    });

    const hasBlockConflict = dayBlocks.some((block) => {
      const bStart = new Date(block.startAt);
      const bEnd = new Date(block.endAt);
      return overlaps(cursor, slotEnd, bStart, bEnd);
    });

    if (!isPast && !hasBookingConflict && !hasBlockConflict) {
      slots.push(cursor.toISOString());
    }

    cursor = addMinutes(cursor, stepMin);
  }

  return slots;
}
