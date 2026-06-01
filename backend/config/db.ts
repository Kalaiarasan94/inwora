import mysql from 'mysql2';

// 1. Create a classic connection pool using your phpMyAdmin credentials
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',              // Default phpMyAdmin user name
  password: '',              // ⚠️ Set to empty string '' if you don't use a password for phpMyAdmin!
  database: 'inwora_db',     // Matches your database name exactly
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 2. Convert it to a modern promise pool to handle async/await operations smoothly
const promisePool = pool.promise();

export default promisePool;