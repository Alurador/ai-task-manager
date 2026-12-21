require('dotenv').config();
const app = require('./src/app');
const db = require('./src/config/db');

const PORT = process.env.PORT || 5000;

(async () => {
    try {
        await db.query('SELECT 1');
        console.log('PostgreSQL подключён');
        app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));
    } catch (err) {
        console.error('Не удалось подключиться к БД:', err.message);
        process.exit(1);
    }
})();