const db = require('../config/db');

exports.getTasks = async (req, res, next) => {
    try {
        const result = await db.query('SELECT * FROM tasks_list ORDER BY task_id DESC');
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

exports.createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ error: 'Поле title обязательно' });
        }
        const result = await db.query(
            'INSERT INTO tasks_list (task_title, task_description) VALUES ($1, $2) RETURNING *',
            [title, description || '']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!['new', 'in_progress', 'done'].includes(status)) {
            return res.status(400).json({ error: 'Некорректный статус' });
        }
        const result = await db.query(
            'UPDATE tasks_list SET task_status = $1 WHERE task_id = $2 RETURNING *',
            [status, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Задача не найдена' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query(
            'DELETE FROM tasks_list WHERE task_id = $1 RETURNING *',
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Задача не найдена' });
        }
        res.json({ message: 'Задача удалена' });
    } catch (err) {
        next(err);
    }
};