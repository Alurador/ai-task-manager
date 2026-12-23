# AI Task Manager (уровень 1)

Веб-приложение для управления задачами: создание, просмотр, изменение статуса и удаление задач.

## Стек
- Backend: Node.js, Express, PostgreSQL
- Frontend: React, Vite, Axios
- Скрипт экспорта: Python (psycopg2)

## Структура
- `server/` — REST API (Node.js + Express)
- `client/` — интерфейс на React
- `scripts/` — Python-скрипт экспорта в CSV

## Запуск

### 1. PostgreSQL
Запустите сервер PostgreSQL (порт 5432) и создайте базу `task_manager_db`, затем выполните `server/db/schema.sql`.

### 2. Backend
```bash
cd server
npm install
npm run dev
## Описание файлов

### server
- `server.js` — точка входа, проверяет подключение к PostgreSQL и запускает сервер на порту 5000.
- `src/app.js` — настройка Express (CORS, JSON, маршруты `/tasks`, `/health`, обработка 404 и ошибок).
- `src/config/db.js` — пул подключений к PostgreSQL.
- `src/controllers/taskController.js` — функции создания, получения, обновления и удаления задач.
- `src/routes/taskRoutes.js` — маршруты `/tasks`.
- `src/middleware/errorHandler.js` — обработка ошибок.
- `db/schema.sql` — SQL-скрипт создания таблицы `tasks_list`.
- `.env.example` — пример переменных окружения.

### client
- `src/App.jsx` — главный компонент, загружает задачи и связывает форму и таблицу.
- `src/components/TaskForm.jsx` — форма создания задачи.
- `src/components/TaskTable.jsx` — таблица задач, выбор статуса, кнопка удаления.
- `src/api/tasks.js` — модуль запросов к API (Axios).
- `vite.config.js` — прокси `/tasks` и `/health` на backend.

### scripts
- `export_tasks.py` — скрипт выгрузки задач из PostgreSQL в CSV.
- `requirements.txt` — зависимости Python (psycopg2-binary).

## Проверка работоспособности

1. Запустите PostgreSQL (порт 5432).
2. Создайте базу `task_manager_db` и выполните `server/db/schema.sql`.
3. Backend: `cd server`, `npm install`, `npm run dev` → `http://localhost:5000`.
4. Frontend: `cd client`, `npm install`, `npm run dev` → `http://localhost:5173`.
5. Проверка API: `http://localhost:5000/health` → `{"status":"ok"}`.
6. Экспорт CSV: `cd scripts`, `py -m pip install -r requirements.txt`, `py export_tasks.py`.