# Telegram Mini App Auth v1

## Goal
Добавить нормальную серверную валидацию Telegram Mini App initData.

## Current flow
1. Mini App получает raw init data из Telegram launch params
2. Mini App отправляет её в header:
   - `Authorization: tma <rawInitData>`
3. Backend валидирует подпись через bot token
4. Backend извлекает Telegram user и доверяет запросу

## Current endpoint
- `GET /auth/me`

## Why it matters
Это правильный современный путь для Mini App:
- не держать API полностью открытым
- не доверять фронту на слово
- привязать CRM пользователей к Telegram user

## Next step
- повесить auth middleware на защищённые CRM routes
- связать telegram user с local user model и roles
