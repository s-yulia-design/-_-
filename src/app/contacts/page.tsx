import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: `${SITE.name} — ${SITE.address}. Телефон ${SITE.phone}`,
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold">Контакты</h1>
        <p className="text-lg text-muted-foreground">Ждём вас и ваших пушистых клиентов</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <CardContent className="flex items-start gap-4 pt-6">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">Адрес</h3>
                <p className="text-muted-foreground">{SITE.address}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 pt-6">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">Телефон</h3>
                <a href={`tel:${SITE.phoneRaw}`} className="text-muted-foreground hover:text-primary">
                  {SITE.phone}
                </a>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 pt-6">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">График работы</h3>
                <p className="text-muted-foreground">{SITE.workingHours}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 pt-6">
              <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div className="space-y-1">
                <h3 className="font-semibold">Связаться</h3>
                <p>
                  <Link href={SITE.telegram} className="text-muted-foreground hover:text-primary">
                    Telegram @petlab_studio
                  </Link>
                </p>
                <p>
                  <Link href={SITE.whatsapp} className="text-muted-foreground hover:text-primary">
                    WhatsApp
                  </Link>
                </p>
                <p>
                  <Link href={SITE.instagram} className="text-muted-foreground hover:text-primary">
                    Instagram @petlab_studio
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/booking">Записаться онлайн</Link>
          </Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Image
            src="/images/telegram-qr.jpg"
            alt="QR-код Telegram-канала PetLab studio"
            width={320}
            height={400}
            className="rounded-2xl border shadow-sm"
          />
          <p className="text-center text-sm text-muted-foreground">
            Подписывайтесь на наш{" "}
            <Link href={SITE.telegram} className="text-primary hover:underline">
              Telegram-канал
            </Link>{" "}
            — фото работ, советы по уходу и новости студии
          </p>
        </div>
      </div>
    </div>
  );
}
