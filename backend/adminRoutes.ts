import { Router, Request, Response } from 'express';
import pool from './config/db.js' // Imports your database setup
import multer from 'multer';
import path from 'path';

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/posters/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// 1. GET ROUTE: Fetches all active jewellery shops from MySQL
router.get('/users', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE is_deleted = 0 ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "MySQL database could not fetch shop listings." });
  }
});

// 1.1 GET ROUTE: Fetches deleted jewellery shops (Trash)
router.get('/users/trash', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE is_deleted = 1 ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch trash." });
  }
});

// 2. PATCH ROUTE: Block or Activate a shop
router.patch('/users/:id/status', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { is_active } = req.body; // This is now passed as 1 or 0 directly
  
  try {
    await pool.query('UPDATE users SET is_active = ? WHERE id = ?', [is_active, id]);
    res.json({ message: "Shop status successfully modified." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update status." });
  }
});

// 2.1 DELETE ROUTE: Move shop to trash
router.delete('/users/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query('UPDATE users SET is_deleted = 1 WHERE id = ?', [id]);
    res.json({ message: "User moved to trash." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete user." });
  }
});

// 2.2 PATCH ROUTE: Restore shop from trash
router.patch('/users/:id/restore', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query('UPDATE users SET is_deleted = 0 WHERE id = ?', [id]);
    res.json({ message: "User restored from trash." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to restore user." });
  }
});

// 3. POST ROUTE: Save today's live gold and silver rates
router.post('/rates', async (req: Request, res: Response) => {
  const { gold_24k, gold_22k, gold_18k, silver, rate_date } = req.body;

  try {
    const queryText = `
      INSERT INTO daily_rates (gold_24k, gold_22k, gold_18k, silver, rate_date) 
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        gold_24k = COALESCE(?, gold_24k),
        gold_22k = COALESCE(?, gold_22k),
        gold_18k = COALESCE(?, gold_18k),
        silver = COALESCE(?, silver);
    `;
    await pool.query(queryText, [
      gold_24k ?? null, gold_22k ?? null, gold_18k ?? null, silver ?? null, rate_date,
      gold_24k ?? null, gold_22k ?? null, gold_18k ?? null, silver ?? null
    ]);
    res.json({ message: "Daily rates successfully saved." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save rates." });
  }
});

// 4. GET ROUTE: Fetch the latest metal rates for the mobile app
router.get('/latest-rates', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM daily_rates ORDER BY rate_date DESC LIMIT 1');
    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch latest rates." });
  }
});

// 5. POST ROUTE: Upload poster for a specific user
router.post('/users/:id/poster', upload.single('posterImage'), async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!req.file) {
    return res.status(400).json({ error: "No image file provided." });
  }

  const posterUrl = `http://192.168.1.6:5000/uploads/posters/${req.file.filename}`;

  try {
    await pool.query('UPDATE users SET poster_url = ? WHERE id = ?', [posterUrl, id]);
    res.json({ message: "Poster successfully assigned to user.", posterUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save poster URL in database." });
  }
});

// 6. GET ROUTE: Fetch user poster by email
router.get('/user-poster/:email', async (req: Request, res: Response) => {
  const { email } = req.params;
  try {
    const [rows] = await pool.query('SELECT poster_url FROM users WHERE email = ?', [email]);
    if (rows[0]) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ error: "User not found." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user poster." });
  }
});

// 7. GET ROUTE: Fetch all subscription plans
router.get('/plans', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM subscription_plans ORDER BY price ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch subscription plans." });
  }
});

// 8. PUT ROUTE: Update a specific plan
router.put('/plans/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price, description, features } = req.body;
  try {
    await pool.query(
      'UPDATE subscription_plans SET name = ?, price = ?, description = ?, features = ? WHERE id = ?',
      [name, price, description, JSON.stringify(features), id]
    );
    res.json({ message: "Plan successfully updated." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update plan." });
  }
});

// --- Auth Routes Integrated ---

// 7. POST ROUTE: Register a new jewellery shop user
router.post('/register', async (req: Request, res: Response) => {
  const { company_name, email, password, phone, address, tagline } = req.body;

  try {
    const queryText = `
      INSERT INTO users (company_name, email, password, password_hash, phone, address, tagline, is_active, subscription_plan)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, 'trial')
    `;
    await pool.query(queryText, [company_name, email, password, password, phone, address, tagline]);
    res.json({ message: "Account successfully created." });
  } catch (err: any) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: "Email address is already registered." });
    } else {
      res.status(500).json({ error: "Failed to create account in database." });
    }
  }
});

// 8. POST ROUTE: User Login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(401).json({ error: "Invalid email or password." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Authentication server error." });
  }
});

export default router;