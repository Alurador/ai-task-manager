const { Pool } = require('pg');
require('dotenv').config();

const dbClient = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

dbClient.on('error', (err) => {
    console.error('Ошибка пула PostgreSQL:', err);
    process.exit(1);
});

module.exports = dbClient;