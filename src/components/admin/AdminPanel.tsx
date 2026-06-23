"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface Booking {
  id: number;
  startAt: string;
  clientName: string;
  phone: string;
  petName: string;
  petBreed: string | null;
  comment: string | null;
  status: string;
  serviceName: string | null;
}

interface WorkingHour {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isActive: boolean;
}

interface BlockedPeriod {
  id: number;
  startAt: string;
  endAt: string;
  reason: string | null;
}

interface Service {
  id: number;
  name: string;
  durationMin: number;
  price: number;
  description: string | null;
  isActive: boolean;
}

const DAY_NAMES = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

const defaultSchedule: WorkingHour[] = Array.from({ length: 7 }, (_, i) => ({
  dayOfWeek: i,
  startTime: "10:00",
  endTime: "19:00",
  isActive: i >= 1 && i <= 6,
}));

function statusBadge(status: string) {
  if (status === "confirmed") return <Badge variant="success">Подтверждена</Badge>;
  if (status === "cancelled") return <Badge variant="destructive">Отменена</Badge>;
  return <Badge variant="warning">Ожидает</Badge>;
}

export function AdminPanel() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [schedule, setSchedule] = useState<WorkingHour[]>(defaultSchedule);
  const [blocks, setBlocks] = useState<BlockedPeriod[]>([]);
  const [serviceList, setServiceList] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const [blockStart, setBlockStart] = useState("");
  const [blockEnd, setBlockEnd] = useState("");
  const [blockReason, setBlockReason] = useState("");

  const [newService, setNewService] = useState({
    name: "",
    durationMin: 60,
    price: 2000,
    description: "",
  });

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      loadData();
    } else {
      const data = await res.json();
      setLoginError(data.error ?? "Ошибка входа");
    }
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function loadData() {
    setLoading(true);
    try {
      const [bookingsRes, scheduleRes, blocksRes, servicesRes] = await Promise.all([
        fetch("/api/admin/bookings"),
        fetch("/api/admin/schedule"),
        fetch("/api/admin/blocks"),
        fetch("/api/admin/services"),
      ]);

      if (bookingsRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (bookingsRes.ok) setBookings(await bookingsRes.json());
      if (scheduleRes.ok) {
        const data = await scheduleRes.json();
        if (data.length > 0) setSchedule(data);
      }
      if (blocksRes.ok) setBlocks(await blocksRes.json());
      if (servicesRes.ok) setServiceList(await servicesRes.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function checkAuth() {
      const res = await fetch("/api/admin/bookings");
      if (res.ok) {
        setAuthenticated(true);
        const data = await res.json();
        setBookings(data);
        const [scheduleRes, blocksRes, servicesRes] = await Promise.all([
          fetch("/api/admin/schedule"),
          fetch("/api/admin/blocks"),
          fetch("/api/admin/services"),
        ]);
        if (scheduleRes.ok) {
          const scheduleData = await scheduleRes.json();
          if (scheduleData.length > 0) setSchedule(scheduleData);
        }
        if (blocksRes.ok) setBlocks(await blocksRes.json());
        if (servicesRes.ok) setServiceList(await servicesRes.json());
      }
    }
    checkAuth();
  }, []);

  async function updateBookingStatus(id: number, status: string) {
    await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadData();
  }

  async function saveSchedule() {
    await fetch("/api/admin/schedule", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(schedule),
    });
    alert("Расписание сохранено");
  }

  async function addBlock(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/blocks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        startAt: new Date(blockStart).toISOString(),
        endAt: new Date(blockEnd).toISOString(),
        reason: blockReason || undefined,
      }),
    });
    setBlockStart("");
    setBlockEnd("");
    setBlockReason("");
    loadData();
  }

  async function deleteBlock(id: number) {
    await fetch(`/api/admin/blocks/${id}`, { method: "DELETE" });
    loadData();
  }

  async function addService(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newService),
    });
    setNewService({ name: "", durationMin: 60, price: 2000, description: "" });
    loadData();
  }

  async function toggleService(service: Service) {
    await fetch(`/api/admin/services/${service.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...service, isActive: !service.isActive }),
    });
    loadData();
  }

  if (!authenticated) {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Вход в админ-панель</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={login} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Пароль</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {loginError && <p className="text-sm text-destructive">{loginError}</p>}
            <Button type="submit" className="w-full">
              Войти
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Админ-панель</h1>
        <Button variant="outline" onClick={logout}>
          Выйти
        </Button>
      </div>

      {loading && <p className="text-sm text-muted-foreground">Загрузка...</p>}

      <Tabs defaultValue="bookings">
        <TabsList className="flex-wrap">
          <TabsTrigger value="bookings">Записи</TabsTrigger>
          <TabsTrigger value="schedule">Расписание</TabsTrigger>
          <TabsTrigger value="blocks">Блокировки</TabsTrigger>
          <TabsTrigger value="services">Услуги</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings">
          <Card>
            <CardHeader>
              <CardTitle>Записи клиентов</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {bookings.length === 0 ? (
                <p className="text-muted-foreground">Записей пока нет</p>
              ) : (
                bookings.map((booking) => (
                  <div key={booking.id} className="rounded-xl border p-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium">
                        {format(new Date(booking.startAt), "d MMM yyyy, HH:mm", { locale: ru })}
                      </p>
                      {statusBadge(booking.status)}
                    </div>
                    <p className="text-sm">
                      {booking.serviceName} · {booking.clientName} · {booking.phone}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.petName}
                      {booking.petBreed ? ` (${booking.petBreed})` : ""}
                    </p>
                    {booking.comment && (
                      <p className="mt-1 text-sm text-muted-foreground">{booking.comment}</p>
                    )}
                    {booking.status === "pending" && (
                      <div className="mt-3 flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => updateBookingStatus(booking.id, "confirmed")}
                        >
                          Подтвердить
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateBookingStatus(booking.id, "cancelled")}
                        >
                          Отменить
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>Рабочие часы</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {schedule.map((day, index) => (
                <div key={day.dayOfWeek} className="flex flex-wrap items-center gap-3">
                  <label className="flex w-16 items-center gap-2">
                    <input
                      type="checkbox"
                      checked={day.isActive}
                      onChange={(e) => {
                        const updated = [...schedule];
                        updated[index] = { ...day, isActive: e.target.checked };
                        setSchedule(updated);
                      }}
                    />
                    {DAY_NAMES[day.dayOfWeek]}
                  </label>
                  <Input
                    type="time"
                    className="w-32"
                    value={day.startTime}
                    disabled={!day.isActive}
                    onChange={(e) => {
                      const updated = [...schedule];
                      updated[index] = { ...day, startTime: e.target.value };
                      setSchedule(updated);
                    }}
                  />
                  <span>—</span>
                  <Input
                    type="time"
                    className="w-32"
                    value={day.endTime}
                    disabled={!day.isActive}
                    onChange={(e) => {
                      const updated = [...schedule];
                      updated[index] = { ...day, endTime: e.target.value };
                      setSchedule(updated);
                    }}
                  />
                </div>
              ))}
              <Button onClick={saveSchedule}>Сохранить расписание</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blocks">
          <Card>
            <CardHeader>
              <CardTitle>Блокировки времени</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={addBlock} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Начало</Label>
                  <Input
                    type="datetime-local"
                    required
                    value={blockStart}
                    onChange={(e) => setBlockStart(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Конец</Label>
                  <Input
                    type="datetime-local"
                    required
                    value={blockEnd}
                    onChange={(e) => setBlockEnd(e.target.value)}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Причина</Label>
                  <Input
                    value={blockReason}
                    onChange={(e) => setBlockReason(e.target.value)}
                    placeholder="Отпуск, обед..."
                  />
                </div>
                <Button type="submit">Добавить блокировку</Button>
              </form>

              <div className="space-y-3">
                {blocks.map((block) => (
                  <div key={block.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3">
                    <div>
                      <p className="text-sm font-medium">
                        {format(new Date(block.startAt), "d MMM yyyy HH:mm", { locale: ru })} —{" "}
                        {format(new Date(block.endAt), "d MMM yyyy HH:mm", { locale: ru })}
                      </p>
                      {block.reason && (
                        <p className="text-sm text-muted-foreground">{block.reason}</p>
                      )}
                    </div>
                    <Button size="sm" variant="outline" onClick={() => deleteBlock(block.id)}>
                      Удалить
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle>Услуги</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {serviceList.map((service) => (
                  <div key={service.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3">
                    <div>
                      <p className="font-medium">
                        {service.name}{" "}
                        {!service.isActive && (
                          <Badge variant="outline">Скрыта</Badge>
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {service.durationMin} мин · {service.price.toLocaleString("ru-RU")} ₽
                      </p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => toggleService(service)}>
                      {service.isActive ? "Скрыть" : "Показать"}
                    </Button>
                  </div>
                ))}
              </div>

              <form onSubmit={addService} className="space-y-4 border-t pt-6">
                <h3 className="font-medium">Добавить услугу</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Название</Label>
                    <Input
                      required
                      value={newService.name}
                      onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Длительность (мин)</Label>
                    <Input
                      type="number"
                      required
                      value={newService.durationMin}
                      onChange={(e) =>
                        setNewService({ ...newService, durationMin: Number(e.target.value) })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Цена (₽)</Label>
                    <Input
                      type="number"
                      required
                      value={newService.price}
                      onChange={(e) =>
                        setNewService({ ...newService, price: Number(e.target.value) })
                      }
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Описание</Label>
                    <Textarea
                      value={newService.description}
                      onChange={(e) =>
                        setNewService({ ...newService, description: e.target.value })
                      }
                    />
                  </div>
                </div>
                <Button type="submit">Добавить</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
