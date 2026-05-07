# PDF v1

## Current implementation
Реализован backend endpoint для настоящего PDF-отчёта.

### Route
- `GET /report/pdf`

### Query params
- `period=day|week|month|halfyear|year|custom`
- `vehicleId=<id>`
- `from=YYYY-MM-DD`
- `to=YYYY-MM-DD`

## Current output
Сейчас endpoint:
- собирает HTML-отчёт
- рендерит его через headless Playwright
- отдаёт `application/pdf`

## Current behavior
Это уже позволяет:
- открывать реальный PDF из Mini App
- скачивать отчёт
- проверять структуру и данные на живом документе

## Next step
- улучшить визуальный шаблон PDF
- добавить разбивку по нескольким машинам отдельно
- добавить брендирование и более красивую типографику
