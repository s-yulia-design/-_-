import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";
import { SITE } from "@/lib/site";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Услуги",
  description: `Услуги ${SITE.name}: стрижка, мытьё, экспресс-линька, SPA-уход для собак и кошек`,
};

export default async function ServicesPage() {
  const allServices = await db
    .select()
    .from(services)
    .where(eq(services.isActive, true));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold">Услуги</h1>
        <p className="text-lg text-muted-foreground">
          Все виды груминга для котиков и собачек в {SITE.city}
        </p>
        <p className="mt-2 text-sm text-primary">{SITE.promo}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {allServices.map((service) => (
          <Card key={service.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{service.name}</CardTitle>
                  <CardDescription>{service.durationMin} минут</CardDescription>
                </div>
                <p className="text-lg font-bold text-primary whitespace-nowrap">
                  {formatPrice(service.price)}
                </p>
              </div>
            </CardHeader>
            {service.description && (
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button asChild size="lg">
          <Link href="/booking">Записаться на услугу</Link>
        </Button>
      </div>
    </div>
  );
}
