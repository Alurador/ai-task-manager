# AI Task Manager (уровень 1)

## 1. Общая информация

Назначение проекта: веб-приложение для управления задачами (создание, просмотр, изменение статуса, удаление).

Реализованные функции:
- создание задачи (заголовок, описание);
- просмотр списка задач;
- изменение статуса задачи (new, in_progress, done);
- удаление задачи;
- экспорт задач в CSV через Python-скрипт.

Примечание: AI-анализ текста (приоритеты, категории) в данной версии не используется, так как реализован Уровень 1 (Junior). Название оставлено "AI Task Manager" по заданию, фактически реализован базовый CRUD.

## 2. Структура проекта

task-manager-my/
├── server/                  # Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── routes/taskRoutes.js
│   │   ├── middleware/errorHandler.js
│   │   └── app.js
│   ├── db/schema.sql
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── client/                  # Frontend (React + Vite)
│   ├── src/
│   │   ├── api/tasks.js
│   │   ├── components/TaskForm.jsx
│   │   ├── components/TaskTable.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   └── package.json
├── scripts/                 # Python-скрипт экспорта
│   ├── export_tasks.py
│   └── requirements.txt
├── .gitignore
└── README.md

Описание основных файлов:
- server/server.js - точка входа, проверяет подключение к PostgreSQL и запускает сервер на порту 5000.
- server/src/app.js - настройка Express, CORS, JSON, маршруты /tasks, /health, обработка 404 и ошибок.
- server/src/config/db.js - пул подключений к PostgreSQL.
- server/src/controllers/taskController.js - функции создания, получения, обновления и удаления задач.
- server/src/routes/taskRoutes.js - маршруты /tasks.
- server/src/middleware/errorHandler.js - обработка ошибок.
- server/db/schema.sql - SQL-скрипт создания таблицы tasks_list.
- client/src/App.jsx - главный компонент, загружает задачи и связывает форму и таблицу.
- client/src/components/TaskForm.jsx - форма создания задачи.
- client/src/components/TaskTable.jsx - таблица задач, выбор статуса, кнопка удаления.
- client/src/api/tasks.js - модуль запросов к API (Axios).
- client/vite.config.js - прокси /tasks и /health на backend.
- scripts/export_tasks.py - скрипт выгрузки задач из PostgreSQL в CSV.
- scripts/requirements.txt - зависимости Python (psycopg2-binary).

## 3. База данных

СУБД: PostgreSQL.

Порядок создания:
1. Запустить сервер PostgreSQL (порт 5432).
2. Создать базу:
CREATE DATABASE task_manager_db;
3. Подключиться к базе task_manager_db.
4. Выполнить SQL-скрипт server/db/schema.sql.

SQL-структура таблицы tasks_list:

CREATE TABLE IF NOT EXISTS tasks_list (
    task_id SERIAL PRIMARY KEY,
    task_title VARCHAR(200) NOT NULL,
    task_description TEXT DEFAULT '',
    task_status VARCHAR(15) NOT NULL DEFAULT 'new',
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    CONSTRAINT valid_status CHECK (task_status IN ('new', 'in_progress', 'done'))
);

CREATE INDEX IF NOT EXISTS idx_task_status ON tasks_list(task_status);

Описание полей:
- task_id - первичный ключ, автоинкремент (SERIAL).
- task_title - заголовок задачи, строка до 200 символов, обязательное (NOT NULL).
- task_description - описание, текст, по умолчанию пустая строка.
- task_status - статус, строка до 15 символов, по умолчанию new, ограничение CHECK (только new, in_progress, done).
- created_at - дата и время создания, автоматически NOW().

## 4. Backend

Технологии: Node.js, Express, PostgreSQL (драйвер pg), dotenv, cors, nodemon.

Установка зависимостей:
cd server
npm install

Настройка окружения: создать файл server/.env (пример - .env.example):
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=task_manager_db

Команда запуска:
npm run dev
Сервер: http://localhost:5000.

API-методы:

1. GET /health - проверка сервера.
Ответ: {"status":"ok"}.

2. GET /tasks - список задач.
Ответ: массив JSON.

3. POST /tasks - создать задачу.
Тело: {"title":"Check API","description":"Test request"}.
Ответ 201:
{"task_id":15,"task_title":"Check API","task_description":"Test request","task_status":"new","created_at":"2026-12-22T18:28:28.969Z"}
Ошибка 400: {"error":"Поле title обязательно"}.

4. PUT /tasks/:id - изменить статус.
Тело: {"status":"done"}.
Ответ 200: обновлённая задача.
Ошибка 400: {"error":"Некорректный статус"}.

5. DELETE /tasks/:id - удалить задачу.
Ответ 200: {"message":"Задача удалена"}.
Ошибка 404: {"error":"Задача не найдена"}.

## 5. Frontend

Технологии: React, Vite, Axios.

Установка и запуск:
cd client
npm install
npm run dev
Приложение: http://localhost:5173.

Основные компоненты:
- App.jsx - загружает задачи через API, связывает форму и таблицу.
- TaskForm.jsx - форма создания задачи (заголовок, описание).
- TaskTable.jsx - таблица задач, выбор статуса (select), кнопка удаления.
- api/tasks.js - запросы к backend (Axios).
- vite.config.js - прокси /tasks и /health на http://localhost:5000.

Взаимодействие с Backend: при открытии страницы React запрашивает GET /tasks; при создании - POST /tasks; при смене статуса - PUT /tasks/:id; при удалении - DELETE /tasks/:id.

## 6. Python

Назначение: выгрузка задач из PostgreSQL в CSV.

Библиотеки: psycopg2-binary.

Установка и запуск:
cd scripts
py -m pip install -r requirements.txt
py export_tasks.py

Результат: файл tasks.csv с заголовками task_id, task_title, task_description, task_status, created_at и строками задач.

## 7. Инструкция по запуску (с нуля)

1. PostgreSQL:
- запустить сервер PostgreSQL (порт 5432);
- создать базу task_manager_db;
- выполнить server/db/schema.sql.

2. Backend:
cd server
npm install
npm run dev
Дождаться PostgreSQL подключён и Backend: http://localhost:5000.

3. Frontend:
cd client
npm install
npm run dev
Открыть http://localhost:5173.

4. Python-скрипт:
cd scripts
py -m pip install -r requirements.txt
py export_tasks.py

Docker: в данной реализации не используется (для Уровня 1 не требуется).

## Проверка работоспособности

- http://localhost:5000/health -> {"status":"ok"}.
- http://localhost:5000/tasks -> JSON со списком задач.
- http://localhost:5173 -> интерфейс: создание, смена статуса, удаление.
- py export_tasks.py -> создан tasks.csv.