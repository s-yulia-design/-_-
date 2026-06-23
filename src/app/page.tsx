import Image from "next/image";
import Link from "next/link";
import { Scissors, Heart, Sparkles, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";
import { SITE, WHY_US } from "@/lib/site";
import { formatPrice } from "@/lib/format";

const features = [
  {
    icon: Heart,
    title: "Бережный подход",
    description: "Работаем с тревожными питомцами без седации — с любовью и терпением",
  },
  {
    icon: Scissors,
    title: "Все виды стрижек",
    description: "Гигиеническая, модельная, креативная — по породе и пожеланию владельца",
  },
  {
    icon: Sparkles,
    title: "Премиальная косметика",
    description: "Профессиональные средства, безопасные для кожи и шерсти",
  },
  {
    icon: Clock,
    title: "Удобная запись",
    description: "Выберите услугу и свободное время онлайн или напишите в Telegram",
  },
];

export default async function HomePage() {
  const activeServices = await db
    .select()
    .from(services)
    .where(eq(services.isActive, true))
    .limit(4);

  return (
    <>
      <section className="bg-gradient-to-b from-accent/60 to-background px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-wide text-primary">
              Студия груминга · {SITE.city}
            </p>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
              {SITE.tagline}
            </h1>
            <p className="mb-4 text-lg text-muted-foreground">
              Стрижка, мытьё, экспресс-линька и SPA-уход для собак и кошек.
              Превращаем груминг в приятный спа-день — без нервов и седативных препаратов.
            </p>
            <p className="mb-8 text-sm font-medium text-primary">{SITE.promo}</p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/booking">Записаться онлайн</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={SITE.telegram}>Telegram-канал</Link>
              </Button>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6">
            <Image
              src="/images/logo-mark.jpg"
              alt={SITE.name}
              width={280}
              height={280}
              className="rounded-full border-4 border-white shadow-lg"
              priority
            />
            <p className="text-center text-sm text-muted-foreground">
              Добро пожаловать в {SITE.name}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Почему PetLab studio</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item) => (
            <Card key={item}>
              <CardContent className="pt-6 text-sm text-muted-foreground">{item}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Услуги</h2>
              <p className="mt-2 text-muted-foreground">Для котиков и собачек</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/services">Все услуги</Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activeServices.map((service) => (
              <Card key={service.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <CardDescription>{service.durationMin} мин</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-bold text-primary">{formatPrice(service.price)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Наши преимущества</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-2 h-8 w-8 text-primary" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-primary px-4 py-16 text-primary-foreground">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Ждём вас и ваших питомцев!</h2>
          <p className="mb-2 opacity-90">{SITE.address}</p>
          <p className="mb-8 opacity-90">{SITE.phone}</p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/booking">Записаться сейчас</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
