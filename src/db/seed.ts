import { db } from "./index";
import { services, workingHours, adminSettings } from "./schema";
import { SERVICES_FROM_CHANNEL } from "@/lib/site";

const defaultWorkingHours = [
  { dayOfWeek: 0, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 1, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 2, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 3, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 4, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 5, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 6, startTime: "10:30", endTime: "19:00", isActive: true },
];

async function seed() {
  const existingServices = await db.select().from(services).limit(1);
  if (existingServices.length === 0) {
    await db.insert(services).values(
      SERVICES_FROM_CHANNEL.map((s) => ({
        name: s.name,
        durationMin: s.durationMin,
        price: s.price,
        description: s.description,
      })),
    );
    console.log("Seeded services");
  }

  const existingHours = await db.select().from(workingHours).limit(1);
  if (existingHours.length === 0) {
    await db.insert(workingHours).values(defaultWorkingHours);
    console.log("Seeded working hours");
  }

  const existingSettings = await db.select().from(adminSettings).limit(1);
  if (existingSettings.length === 0) {
    await db.insert(adminSettings).values([{ key: "slot_buffer_min", value: "15" }]);
    console.log("Seeded admin settings");
  }

  console.log("Seed completed");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
