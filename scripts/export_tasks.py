import csv
import os
import sys
import psycopg2

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_NAME = os.getenv("DB_NAME", "task_manager_db")

OUTPUT = sys.argv[1] if len(sys.argv) > 1 else "tasks.csv"


def main():
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            dbname=DB_NAME,
        )
    except Exception as e:
        print(f"Ошибка подключения к БД: {e}")
        sys.exit(1)

    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT task_id, task_title, task_description, task_status, created_at "
                "FROM tasks_list ORDER BY task_id"
            )
            rows = cur.fetchall()
            columns = [desc[0] for desc in cur.description]
    finally:
        conn.close()

    with open(OUTPUT, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow(columns)
        writer.writerows(rows)

    print(f"Экспортировано {len(rows)} задач в {OUTPUT}")


if __name__ == "__main__":
    main()