import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  durationMin: integer("duration_min").notNull(),
  price: integer("price").notNull(),
  description: text("description"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
});

export const workingHours = sqliteTable("working_hours", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  dayOfWeek: integer("day_of_week").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
});

export const blockedPeriods = sqliteTable("blocked_periods", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startAt: text("start_at").notNull(),
  endAt: text("end_at").notNull(),
  reason: text("reason"),
});

export const bookings = sqliteTable("bookings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  serviceId: integer("service_id")
    .notNull()
    .references(() => services.id),
  startAt: text("start_at").notNull(),
  endAt: text("end_at").notNull(),
  clientName: text("client_name").notNull(),
  phone: text("phone").notNull(),
  petName: text("pet_name").notNull(),
  petBreed: text("pet_breed"),
  comment: text("comment"),
  status: text("status", { enum: ["pending", "confirmed", "cancelled"] })
    .notNull()
    .default("pending"),
  createdAt: text("created_at").notNull(),
});

export const adminSettings = sqliteTable("admin_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
});

export type Service = typeof services.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type WorkingHour = typeof workingHours.$inferSelect;
export type BlockedPeriod = typeof blockedPeriods.$inferSelect;
