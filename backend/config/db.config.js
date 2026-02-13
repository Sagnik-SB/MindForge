require('dotenv').config();

if (!process.env.DB_USER || !process.env.DB_NAME) {
    console.warn("WARNING: Database environment variables (DB_USER, DB_NAME) are missing. Check your .env file.");
}
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise();
