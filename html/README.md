# PetLab studio — статический HTML-сайт

Простая версия сайта без Node.js. Работает в любом браузере.

## Как открыть

1. Откройте папку `html`
2. Дважды кликните на **`index.html`**

Или перетащите `index.html` в окно браузера.

## Структура

```
html/
├── index.html      — главная
├── services.html   — услуги
├── gallery.html    — галерея
├── about.html      — о мастере
├── contacts.html   — контакты
├── booking.html    — запись (через WhatsApp)
├── css/style.css
├── js/main.js
└── images/         — логотип и QR-код
```

## Публикация в интернет

Загрузите всю папку `html` на любой хостинг:

- [Timeweb](https://timeweb.com), [Beget](https://beget.com) — через файловый менеджер
- [GitHub Pages](https://pages.github.com) — бесплатно
- [Netlify Drop](https://app.netlify.com/drop) — перетащите папку

## Запись клиентов

На странице «Запись» форма открывает WhatsApp с готовым текстом заявки.

Для онлайн-календаря со слотами используйте версию на Next.js (`npm run dev` в корне проекта).
