# PetLab studio — сайт-визитка грумера

Сайт студии груминга [PetLab studio](https://t.me/petlab_studio) в Волгограде с онлайн-записью и уведомлениями в Telegram.

## Стек

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- SQLite + Drizzle ORM
- Telegram Bot API

## Быстрый старт

### Вариант 1 — HTML (без установки)

Откройте файл **`html/index.html`** в браузере. Подробнее: [html/README.md](html/README.md)

### Вариант 2 — Next.js (с онлайн-календарём)

#### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка окружения

Скопируйте `.env.example` в `.env` и заполните переменные:

```bash
cp .env.example .env
```

| Переменная | Описание |
|------------|----------|
| `DATABASE_URL` | Путь к SQLite БД (по умолчанию `file:./data/groomer.db`) |
| `TELEGRAM_BOT_TOKEN` | Токен бота от [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | ID чата мастера для уведомлений |
| `ADMIN_PASSWORD` | Пароль для входа в `/admin` |
| `NEXT_PUBLIC_SITE_URL` | URL сайта для sitemap (при деплое) |

### 3. Инициализация базы данных

```bash
npm run db:setup
```

### 4. Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Страницы

| URL | Описание |
|-----|----------|
| `/` | Главная |
| `/services` | Услуги и цены |
| `/gallery` | Галерея работ |
| `/about` | О мастере |
| `/contacts` | Контакты и карта |
| `/booking` | Онлайн-запись |
| `/admin` | Админ-панель |

## Настройка Telegram-бота

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot` и следуйте инструкциям
3. Скопируйте токен в `TELEGRAM_BOT_TOKEN`
4. Напишите боту `/start`
5. Откройте в браузере: `https://api.telegram.org/bot<TOKEN>/getUpdates`
6. Найдите `"chat":{"id":123456789}` и скопируйте ID в `TELEGRAM_CHAT_ID`

## Деплой на Vercel

1. Загрузите проект на GitHub
2. Импортируйте репозиторий на [vercel.com](https://vercel.com)
3. Добавьте переменные окружения из `.env`
4. **Важно:** SQLite на Vercel не сохраняется между деплоями. Для продакшена используйте [Turso](https://turso.tech) или PostgreSQL (Supabase).

## Кастомизация контента

- Тексты и контакты: `src/lib/site.ts`
- Логотип: `public/images/logo-mark.jpg` (из Telegram-канала)
- QR-код канала: `public/images/telegram-qr.jpg`
- Услуги и расписание: через админ-панель `/admin` или `npm run db:update-brand`

## Скрипты

```bash
npm run dev          # Разработка
npm run build        # Сборка
npm run start        # Продакшен-сервер
npm run db:generate  # Генерация миграций
npm run db:migrate   # Применение миграций
npm run db:seed      # Заполнение начальными данными
```
