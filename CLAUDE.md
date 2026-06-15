# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Massage Dao** — сайт массажиста Романа в Софии (Болгария). Лендинг + внутренние страницы. Три языка планируются (RU / EN / BG); сейчас контент только на RU.

> **Текущее состояние:** в репозитории — статический HTML/CSS/JS прототип в `prototype/`. WordPress-темы пока **нет** — это конечная цель (см. PRD), а не текущий код. Не предполагай наличие PHP, WordPress, Polylang или сборщика — их нет.

## Structure

```text
prototype/
├── index.html          # Лендинг — все секции (nav, hero, about, services, steps,
│                       #   certificates, blog preview, reviews, faq, footer, float widget)
├── services.html       # Все услуги детально
├── about.html          # О Романе
├── certificates.html   # Подарочные сертификаты
├── blog.html           # Список статей
├── blog-post.html      # Отдельная статья
├── contacts.html       # Контакты + карта
├── css/style.css       # ЕДИНСТВЕННЫЙ стиль — ~2600 строк, 20 нумерованных секций
├── js/main.js          # ЕДИНСТВЕННЫЙ скрипт — vanilla JS, без зависимостей
└── assets/img/         # Изображения (Roman.webp, viber.svg и заглушки)

PRD.md                  # Полные требования и конечное видение (WordPress-стек)
```

## Running

Нет билда и тестов. Открой `prototype/index.html` в браузере напрямую или через live server. Все страницы связаны относительными ссылками внутри `prototype/`.

## Conventions (соблюдай существующий стиль)

- **CSS — BEM-нейминг:** `block__element--modifier` (`nav__menu--open`, `service-card__title`, `faq__item--active`). Состояния задаются классами, которые переключает JS.
- **Один файл CSS, один файл JS.** Не дроби на модули и не подключай фреймворки/сборщики. Новые стили добавляй в соответствующую нумерованную секцию `style.css` (`1. DESIGN TOKENS` … `20. PRINT STYLES`).
- **Дизайн-токены — только CSS-переменные из `:root`** (`style.css` секция 1). Не хардкодь цвета/отступы/радиусы/тени. Доступны расширенные оттенки (`--sage-light/-dark`, `--terracotta-light/-dark`), 8-точечная шкала отступов `--sp-1…--sp-11`, `--radius-*`, `--shadow-*`, `--ease-*`.
- **JS — vanilla, всё внутри одного `DOMContentLoaded`** в `main.js` (пронумерованные фичи: меню, sticky nav, smooth scroll, FAQ-аккордеон, float-виджет, scroll-to-top кнопка `.scroll-top`, scroll-reveal `.fade-in`, active-link, reduced-motion). Селекторы — по BEM-классам.
- **Шрифты:** Cormorant Garamond (заголовки) + Inter (тело), Google Fonts с `font-display: swap`.
- **Иконки — инлайн SVG** (Lucide/Heroicons, `stroke="currentColor"`). Эмодзи не использовать.

## Design Tokens

Базовая палитра (полный набор — в `:root` секции 1 `style.css`):

```css
--bg: #F7F4EF          /* тёплый белый фон */
--surface: #EDEAE3     /* поверхность карточек/секций */
--graphite: #252521    /* глубокий почти-чёрный */
--sage: #7A8C6E        /* шалфейно-оливковый, главный акцент */
--terracotta: #B85E48  /* терракота, CTA и второй акцент (WCAG AA 5.1:1) */
--text: #2C2B27        /* основной текст */
--muted: #8A8880       /* второстепенный текст */
```

## Key Constraints

- **Mobile-first:** аудитория 70–80% mobile. Вёрстка от 375px до 1440px.
- **Без цен на сайте.** Все CTA ведут в мессенджер — deep-links: `wa.me/359882828401?text=...`, `viber://chat?number=%2B359882828401`, `https://t.me/massage_bg_sofia`. Цена всегда "уточняйте в мессенджере".
- **prefers-reduced-motion:** анимации обязаны отключаться (уже учтено в CSS секции 19 и в `main.js`). Сохраняй это при добавлении анимаций.
- **Контраст ≥ 4.5:1 (WCAG AA).** Hover-переходы 150–300ms на интерактиве.
- **Изображения:** WebP + `srcset`, `loading="lazy"`. Сейчас многие — заглушки (`Roman.webp` переиспользуется).

## i18n

Конечная цель — RU / EN / BG. В разметке есть переключатель языков (Nav и Footer), но он **статический/нефункциональный** — реального перевода контента нет. При работе над i18n не считай, что Polylang или маршрутизация языков уже подключены.

## Contact Details (хардкод в шаблонах)

- Phone / WhatsApp / Viber: `+359 88 282 8401`
- Telegram (запись): `@massage_bg_sofia` → `https://t.me/massage_bg_sofia`
- Telegram-канал (отзывы): `https://t.me/massage_dao`
- Instagram: `https://www.instagram.com/massage.dao`
- Адрес: бул. проф. Цветан Лазаров 602, блок А, ап. 73, 13 этаж, метро Дружба, София

## PRD

Полные требования, конечное видение и целевой стек (WordPress / кастомная тема / Polylang / ACF) — в [PRD.md](PRD.md). Используй для понимания «куда движется проект», но помни: текущий код — статический прототип.
