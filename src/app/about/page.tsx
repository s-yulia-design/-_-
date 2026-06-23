import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Award, Heart, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "О мастере",
  description: `Татьяна — профессиональный грумер ${SITE.name} в ${SITE.city}. 8 лет опыта, бережный подход к тревожным питомцам`,
};

const highlights = [
  {
    icon: Award,
    title: "8 лет опыта",
    text: "Обучение у лучших мастеров, сотни часов практики с разными породами и характерами",
  },
  {
    icon: Scissors,
    title: "Индивидуальный подход",
    text: "Стрижки по породе и пожеланию владельца. Котов принимаем только в присутствии хозяина",
  },
  {
    icon: Heart,
    title: "Без седации",
    text: "Метод позитивного подкрепления, терпение и забота — даже для самых тревожных хвостиков",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-start gap-10 md:grid-cols-[280px_1fr]">
        <div className="mx-auto">
          <Image
            src="/images/logo-mark.jpg"
            alt={SITE.name}
            width={280}
            height={280}
            className="rounded-full border-4 border-white shadow-md"
          />
        </div>
        <div>
          <h1 className="mb-4 text-4xl font-bold">Привет! Я — {SITE.groomerName}</h1>
          <p className="mb-4 text-lg text-muted-foreground">
            Профессиональный грумер, которая знает: в душе каждый «невоспитанный» хвостик —
            просто нежный ангелочек. Моя цель — не просто сделать питомца красивым, а превратить
            груминг в приятный спа-день.
          </p>
          <p className="mb-4 text-muted-foreground">
            Когда-то я, как и многие, искала своё призвание. Но всё изменилось, когда в моей жизни
            появился первый «трудный клиент» — упрямый, лохматый и свято веривший, что расчёска
            это орудие пыток. Я поняла: красота не должна быть пыткой!
          </p>
          <p className="mb-6 text-muted-foreground">
            Прошла обучение, переняла опыт у зарубежных мастеров и теперь помогаю даже самым
            тревожным питомцам пережить груминг без слёз. Груминг для меня — это понимание
            каждого хвостика, терпение и радость от преображения.
          </p>
          <Button asChild>
            <Link href="/booking">Записаться ко мне</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <Card key={item.title}>
            <CardContent className="pt-6">
              <item.icon className="mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
