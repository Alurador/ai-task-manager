# AI Task Manager (уровень 1)

Веб-приложение для управления задачами: создание, просмотр, изменение статуса и удаление задач.

## Стек
- Backend: Node.js, Express, PostgreSQL
- Frontend: React, Vite, Axios
- Скрипт экспорта: Python (psycopg2)

## Структура
- `server/` - REST API (Node.js + Express)
- `client/` - интерфейс на React
- `scripts/` - Python-скрипт экспорта в CSV

## Запуск

### 1. PostgreSQL
Запустите сервер PostgreSQL (порт 5432) и создайте базу `task_manager_db`, затем выполните `server/db/schema.sql`.

### 2. Backend
```bash
cd server
npm install
npm run dev