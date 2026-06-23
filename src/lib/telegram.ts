import { formatBookingDate } from "./format";

interface BookingNotification {
  serviceName: string;
  durationMin: number;
  startAt: string;
  clientName: string;
  phone: string;
  petName: string;
  petBreed?: string | null;
  comment?: string | null;
}

export async function sendBookingNotification(booking: BookingNotification) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram not configured, skipping notification");
    return { ok: false, skipped: true };
  }

  const lines = [
    "🐾 <b>Новая запись!</b>",
    "",
    `<b>Услуга:</b> ${booking.serviceName} (${booking.durationMin} мин)`,
    `<b>Дата:</b> ${formatBookingDate(booking.startAt)}`,
    `<b>Клиент:</b> ${booking.clientName}, ${booking.phone}`,
    `<b>Питомец:</b> ${booking.petName}${booking.petBreed ? ` (${booking.petBreed})` : ""}`,
  ];

  if (booking.comment) {
    lines.push(`<b>Комментарий:</b> ${booking.comment}`);
  }

  const text = lines.join("\n");

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    },
  );

  if (!response.ok) {
    const error = await response.text();
    console.error("Telegram error:", error);
    return { ok: false, error };
  }

  return { ok: true };
}
