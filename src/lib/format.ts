import { format } from "date-fns";
import { ru } from "date-fns/locale";

export function formatSlotDisplay(iso: string): string {
  return format(new Date(iso), "HH:mm", { locale: ru });
}

export function formatBookingDate(iso: string): string {
  return format(new Date(iso), "d MMMM yyyy, HH:mm", { locale: ru });
}

export function formatPrice(price: number): string {
  if (!price || price <= 0) return "уточняйте при записи";
  return `${price.toLocaleString("ru-RU")} ₽`;
}
