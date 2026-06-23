import { db } from "./index";
import { services, workingHours } from "./schema";
import { SERVICES_FROM_CHANNEL } from "@/lib/site";

const workingHoursData = [
  { dayOfWeek: 0, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 1, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 2, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 3, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 4, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 5, startTime: "10:30", endTime: "19:00", isActive: true },
  { dayOfWeek: 6, startTime: "10:30", endTime: "19:00", isActive: true },
];

async function updateBrand() {
  await db.delete(services);
  await db.insert(services).values(
    SERVICES_FROM_CHANNEL.map((s) => ({
      name: s.name,
      durationMin: s.durationMin,
      price: s.price,
      description: s.description,
    })),
  );
  console.log("Updated services");

  await db.delete(workingHours);
  await db.insert(workingHours).values(workingHoursData);
  console.log("Updated working hours");

  console.log("Brand data updated for PetLab studio");
}

updateBrand().catch((err) => {
  console.error(err);
  process.exit(1);
});
