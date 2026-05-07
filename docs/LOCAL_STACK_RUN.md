# Local stack run

## Что входит в стек
- PostgreSQL
- backend API
- Telegram bot
- Telegram Mini App frontend

## 1. Подготовка env
В корне проекта:

```bash
cp .env.example .env
```

Заполни в `.env`:
- `DATABASE_URL`
- `TELEGRAM_BOT_TOKEN`
- при необходимости `API_BASE_URL`
- при необходимости `VITE_API_BASE_URL`
- при необходимости `CORS_ORIGIN`

## 2. Установка зависимостей
```bash
npm install
```

## 3. Подготовка базы
Убедись, что PostgreSQL запущен и база существует.

Пример:
```bash
createdb crm_logistics
```

Потом:
```bash
npm run prisma:generate
npm run prisma:push
```

## 4. Запуск backend
```bash
npm run dev
```

API по умолчанию:
- `http://localhost:3010`

## 5. Запуск Mini App frontend
В отдельной вкладке терминала:
```bash
npm run dev:frontend
```

Frontend по умолчанию:
- `http://localhost:3020`

## 6. Запуск CRM bot
В ещё одной вкладке терминала:
```bash
npm run dev:bot
```

## 7. Минимальная проверка
1. открыть frontend
2. добавить машину
3. добавить ходку
4. добавить расход
5. проверить summary
6. проверить Telegram bot командами `/start`, `/vehicles`, `/summary`

## 8. Что дальше
После локального запуска:
- подключаем Mini App URL к BotFather
- настраиваем HTTPS
- даём кнопки открытия Web App из CRM-бота
