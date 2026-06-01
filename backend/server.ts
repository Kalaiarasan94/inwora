import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import adminRoutes from './adminRoutes.js';
import aiRoutes from './aiRoutes.js';
import pool from './config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from the 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure multer for logo uploads
const logoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/logos/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'logo-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const uploadLogo = multer({ storage: logoStorage });

// --- Dedicated Auth Endpoints (to ensure they work) ---

app.post('/api/auth/register', async (req: Request, res: Response) => {
  const { company_name, email, password, phone, address, tagline } = req.body;
  try {
    const queryText = `
      INSERT INTO users (company_name, email, password, password_hash, phone, address, tagline, is_active, is_deleted, subscription_plan)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, 0, 'trial')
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

app.post('/api/auth/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    if (rows.length > 0) {
      const user = rows[0];
      // Do not send password back
      delete user.password;
      delete user.password_hash;
      res.json(user);
    } else {
      res.status(401).json({ error: "Invalid email or password." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Authentication server error." });
  }
});

app.put('/api/auth/profile/:id', uploadLogo.single('logo'), async (req: Request, res: Response) => {
  const { id } = req.params;
  const { company_name, phone, address, tagline } = req.body;
  let logoUrl = req.body.logo_url;

  if (req.file) {
    logoUrl = `http://10.118.181.213:5000/uploads/logos/${req.file.filename}`;
  }

  try {
    await pool.query(
      'UPDATE users SET company_name = ?, phone = ?, address = ?, tagline = ?, logo_url = ? WHERE id = ?',
      [company_name, phone, address, tagline, logoUrl, id]
    );
    
    const [rows]: any = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    const user = rows[0];
    delete user.password;
    delete user.password_hash;
    res.json({ message: "Profile updated successfully.", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update profile." });
  }
});

app.get('/api/auth/profile-by-email/:email', async (req: Request, res: Response) => {
  const { email } = req.params;
  try {
    const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length > 0) {
      const user = rows[0];
      delete user.password;
      delete user.password_hash;
      res.json({ user });
    } else {
      res.status(404).json({ error: "User not found." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profile." });
  }
});

// Attach your routes
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('🚀 Inwora TypeScript Backend Engine is Online!');
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`===================================================`);
  console.log(`🚀 TS API SERVER RUNNING LIVE AT: http://10.118.181.213:${PORT}`);
  console.log(`===================================================`);
});