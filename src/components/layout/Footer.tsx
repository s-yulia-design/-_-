import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <Image
              src="/images/logo-mark.jpg"
              alt={SITE.name}
              width={48}
              height={48}
              className="rounded-full border border-border"
            />
            <span className="font-semibold text-primary">{SITE.name}</span>
          </div>
          <p className="text-sm text-muted-foreground">{SITE.tagline}</p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {SITE.address}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            {SITE.workingHours}
          </p>
        </div>

        <div className="text-sm">
          <p className="mb-2 font-medium">Мы в соцсетях</p>
          <div className="flex flex-wrap gap-4">
            <Link href={SITE.telegram} className="text-muted-foreground hover:text-primary">
              Telegram
            </Link>
            <Link href={SITE.instagram} className="text-muted-foreground hover:text-primary">
              Instagram
            </Link>
            <Link href={SITE.whatsapp} className="text-muted-foreground hover:text-primary">
              WhatsApp
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. {SITE.city}.
      </div>
    </footer>
  );
}
