import { z } from "zod";

export const phoneSchema = z
  .string()
  .min(10, "Введите корректный номер телефона")
  .regex(/^\+?7[\d\s\-()]{10,}$/, "Формат: +7 (999) 123-45-67");

export const createBookingSchema = z.object({
  serviceId: z.coerce.number().int().positive(),
  startAt: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/)),
  clientName: z.string().min(2, "Введите имя").max(100),
  phone: phoneSchema,
  petName: z.string().min(1, "Введите кличку питомца").max(100),
  petBreed: z.string().max(100).optional(),
  comment: z.string().max(500).optional(),
  website: z.string().max(0).optional(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]),
});

export const workingHourSchema = z.object({
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  isActive: z.boolean(),
});

export const blockedPeriodSchema = z.object({
  startAt: z.string(),
  endAt: z.string(),
  reason: z.string().max(200).optional(),
});

export const serviceSchema = z.object({
  name: z.string().min(2).max(100),
  durationMin: z.coerce.number().int().min(15).max(480),
  price: z.coerce.number().int().min(0),
  description: z.string().max(500).optional(),
  isActive: z.boolean().optional(),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1),
});
