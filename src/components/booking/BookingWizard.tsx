"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatSlotDisplay } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Service {
  id: number;
  name: string;
  durationMin: number;
  price: number;
  description: string | null;
}

interface BookingWizardProps {
  services: Service[];
}

type Step = "service" | "datetime" | "form" | "done";

interface BookingResult {
  serviceName: string;
  startAt: string;
  clientName: string;
  phone: string;
  petName: string;
}

export function BookingWizard({ services }: BookingWizardProps) {
  const [step, setStep] = useState<Step>("service");
  const [serviceId, setServiceId] = useState<string>("");
  const [date, setDate] = useState<Date | undefined>();
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);

  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [petName, setPetName] = useState("");
  const [petBreed, setPetBreed] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");

  const selectedService = services.find((s) => s.id === Number(serviceId));

  useEffect(() => {
    if (!date || !serviceId) {
      setSlots([]);
      return;
    }

    const dateStr = format(date, "yyyy-MM-dd");
    setLoadingSlots(true);
    setSelectedSlot("");
    setError("");

    fetch(`/api/slots?date=${dateStr}&serviceId=${serviceId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setSlots(data.slots ?? []);
      })
      .catch(() => setError("Не удалось загрузить свободное время"))
      .finally(() => setLoadingSlots(false));
  }, [date, serviceId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlot || !serviceId) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: Number(serviceId),
          startAt: selectedSlot,
          clientName,
          phone,
          petName,
          petBreed: petBreed || undefined,
          comment: comment || undefined,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Ошибка записи");

      setResult({
        serviceName: data.booking.serviceName,
        startAt: data.booking.startAt,
        clientName: data.booking.clientName,
        phone: data.booking.phone,
        petName: data.booking.petName,
      });
      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка записи");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "done" && result) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardHeader className="text-center">
          <div className="mb-2 text-5xl">✅</div>
          <CardTitle>Запись оформлена!</CardTitle>
          <CardDescription>Мы свяжемся с вами для подтверждения</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-center">
          <p>
            <strong>{result.serviceName}</strong>
          </p>
          <p>
            {format(new Date(result.startAt), "d MMMM yyyy, HH:mm", { locale: ru })}
          </p>
          <p className="text-sm text-muted-foreground">
            {result.clientName} · {result.phone} · {result.petName}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex justify-center gap-2 text-sm">
        {(["service", "datetime", "form"] as const).map((s, i) => (
          <span
            key={s}
            className={cn(
              "rounded-full px-3 py-1",
              step === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {i + 1}. {s === "service" ? "Услуга" : s === "datetime" ? "Дата и время" : "Данные"}
          </span>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-red-50 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {step === "service" && (
        <Card>
          <CardHeader>
            <CardTitle>Выберите услугу</CardTitle>
            <CardDescription>Длительность влияет на доступные слоты</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={serviceId} onValueChange={setServiceId}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите услугу" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={String(service.id)}>
                    {service.name} — {service.durationMin} мин
                    {service.price > 0 ? `, ${service.price.toLocaleString("ru-RU")} ₽` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedService?.description && (
              <p className="text-sm text-muted-foreground">{selectedService.description}</p>
            )}
            <Button
              className="w-full"
              disabled={!serviceId}
              onClick={() => setStep("datetime")}
            >
              Далее
            </Button>
          </CardContent>
        </Card>
      )}

      {step === "datetime" && (
        <Card>
          <CardHeader>
            <CardTitle>Выберите дату и время</CardTitle>
            {selectedService && (
              <CardDescription>
                {selectedService.name} · {selectedService.durationMin} мин
              </CardDescription>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
              />
            </div>

            {date && (
              <div>
                <p className="mb-3 text-sm font-medium">
                  Свободное время на {format(date, "d MMMM", { locale: ru })}:
                </p>
                {loadingSlots ? (
                  <p className="text-sm text-muted-foreground">Загрузка...</p>
                ) : slots.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    На эту дату нет свободных слотов. Выберите другую дату.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {slots.map((slot) => (
                      <Button
                        key={slot}
                        type="button"
                        variant={selectedSlot === slot ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {formatSlotDisplay(slot)}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("service")}>
                Назад
              </Button>
              <Button
                className="flex-1"
                disabled={!selectedSlot}
                onClick={() => setStep("form")}
              >
                Далее
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "form" && (
        <Card>
          <CardHeader>
            <CardTitle>Ваши данные</CardTitle>
            <CardDescription>
              {selectedService?.name} ·{" "}
              {selectedSlot &&
                format(new Date(selectedSlot), "d MMMM yyyy, HH:mm", { locale: ru })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <Input
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientName">Ваше имя *</Label>
                <Input
                  id="clientName"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Телефон *</Label>
                <Input
                  id="phone"
                  required
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="petName">Кличка питомца *</Label>
                <Input
                  id="petName"
                  required
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="petBreed">Порода</Label>
                <Input
                  id="petBreed"
                  value={petBreed}
                  onChange={(e) => setPetBreed(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comment">Комментарий</Label>
                <Textarea
                  id="comment"
                  placeholder="Особенности поведения, пожелания..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setStep("datetime")}>
                  Назад
                </Button>
                <Button type="submit" className="flex-1" disabled={submitting}>
                  {submitting ? "Отправка..." : "Записаться"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
