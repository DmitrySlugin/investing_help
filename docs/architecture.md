# Архитектура

## Почему не делать сразу только desktop

Если сделать систему как web-first продукт с desktop-оболочкой, мы получим:

- одну кодовую базу для web и macOS;
- более быструю разработку интерфейса;
- возможность позже добавить Telegram/Web API без переделки ядра;
- проще внедрить фоновые задачи и сбор данных.

## Рекомендуемая схема

### Frontend

- `React + TypeScript + Vite`
- страницы:
  - dashboard;
  - портфели;
  - позиции;
  - сделки;
  - календарь выплат;
  - события эмитентов;
  - размещения облигаций;
  - импорт брокерских отчетов;
  - настройки уведомлений.

### Backend API

- `Fastify` как быстрый старт;
- модули:
  - `auth`;
  - `portfolio`;
  - `assets`;
  - `transactions`;
  - `analytics`;
  - `events`;
  - `bond-offers`;
  - `notifications`;
  - `broker-import`;
  - `telegram`.

### Desktop App

- `Tauri` как macOS shell;
- системные уведомления;
- deep links;
- secure storage для токенов.

### Database

- `PostgreSQL`
- основные сущности:
  - `users`
  - `portfolios`
  - `assets`
  - `positions`
  - `transactions`
  - `cash_flows`
  - `corporate_events`
  - `bond_issues`
  - `watchlists`
  - `notification_rules`
  - `broker_imports`

## Базовая модель данных

### Asset

- `id`
- `type`
- `ticker`
- `isin`
- `name`
- `currency`
- `exchange`
- `sector`
- `country`
- `issuer`
- `coupon_rate`
- `maturity_date`

### Transaction

- `id`
- `portfolio_id`
- `asset_id`
- `type`
- `trade_date`
- `settlement_date`
- `quantity`
- `price`
- `amount`
- `fee`
- `currency`
- `comment`
- `source`

### CorporateEvent

- `id`
- `asset_id`
- `event_type`
- `title`
- `event_date`
- `record_date`
- `payment_date`
- `amount_per_share`
- `currency`
- `status`
- `source`

## Источники данных

### Рыночные данные

- MOEX / ISS для российских инструментов;
- внешние market data APIs для международных бумаг;
- ручной импорт как резервный режим.

### События

- эмитенты;
- биржевые календари;
- disclosure-ленты;
- публичные страницы размещений облигаций.

## Принцип запуска

### Локальная разработка

- frontend отдельно;
- backend отдельно;
- база отдельно;
- desktop-оболочка подключается после стабилизации web-интерфейса.

### Продакшн

- один API;
- worker для фоновых задач;
- Telegram bot как отдельный процесс или модуль;
- desktop клиент работает поверх того же API.
