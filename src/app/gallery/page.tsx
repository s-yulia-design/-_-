import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Галерея",
  description: "Работы PetLab studio — до и после груминга собак и кошек",
};

const galleryItems = [
  { title: "Кай — мальтипу, первый груминг", emoji: "🐩" },
  { title: "Кики — прибрали кудряшки", emoji: "🐕" },
  { title: "Мула — экспресс-линька мейн-куна", emoji: "🐱" },
  { title: "Арни — белоснежный бунтарь", emoji: "🐶" },
  { title: "Филя — первый груминг", emoji: "🐕‍🦺" },
  { title: "Фисташка — с зелёными глазками", emoji: "😺" },
  { title: "Нюша, Барни, Сеня", emoji: "🐕" },
  { title: "Печенька — до и после", emoji: "🍪" },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold">Галерея работ</h1>
        <p className="text-lg text-muted-foreground">
          Наши пушистые клиенты и рубрика «До и после»
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <div
            key={item.title}
            className="group overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
          >
            <div className="flex aspect-square items-center justify-center bg-secondary text-6xl transition-transform group-hover:scale-105">
              {item.emoji}
            </div>
            <p className="p-4 text-sm font-medium">{item.title}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Больше фото — в нашем{" "}
        <Link href="https://t.me/petlab_studio" className="text-primary hover:underline">
          Telegram-канале
        </Link>
      </p>

      <div className="mt-8 text-center">
        <Button asChild>
          <Link href="/booking">Записаться</Link>
        </Button>
      </div>
    </div>
  );
}
