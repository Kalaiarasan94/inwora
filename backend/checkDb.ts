import pool from './config/db.js';

async function check() {
  try {
    const [rows]: any = await pool.query('SELECT id, company_name, email, poster_url FROM users');
    console.log(JSON.stringify(rows, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

check();
