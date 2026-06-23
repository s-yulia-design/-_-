import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { db } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";

export const metadata: Metadata = {
  title: "Онлайн-запись",
  description: "Выберите услугу, дату и удобное время для записи к грумеру",
};

export default async function BookingPage() {
  const activeServices = await db
    .select()
    .from(services)
    .where(eq(services.isActive, true));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold">Онлайн-запись</h1>
        <p className="text-lg text-muted-foreground">
          Выберите услугу, дату и свободное время
        </p>
      </div>
      <BookingWizard services={activeServices} />
    </div>
  );
}
