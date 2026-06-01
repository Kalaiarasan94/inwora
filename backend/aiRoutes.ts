import { Router, Request, Response } from 'express';
import pool from './config/db.js';
import { generatePoster } from './posterService.js';
import path from 'path';

const router = Router();

// This endpoint generates a professional jewelry poster using Sharp
router.post('/generate-poster', async (req: Request, res: Response) => {
  const { 
    userId, 
    shopName, 
    tagline, 
    address, 
    phone, 
    gold24, 
    gold22, 
    gold18, 
    silver, 
    theme, 
    logoUrl 
  } = req.body;

  try {
    // Resolve logo path if it's a URL or relative path
    let logoPath = '';
    if (logoUrl) {
      if (logoUrl.includes('/uploads/')) {
        // Extract relative path from URL if it's an absolute URL
        const relativePath = logoUrl.split('/uploads/')[1];
        logoPath = path.resolve('./uploads/', relativePath);
      } else if (logoUrl.startsWith('/uploads')) {
        logoPath = path.resolve('.' + logoUrl);
      }
    }

    const result = await generatePoster({
      shopName,
      tagline,
      address,
      phone,
      gold24,
      gold22,
      gold18,
      silver,
      theme,
      logoPath: logoPath
    });

    if (result.success) {
      // Save this AI generated poster URL back to the user's profile if userId is provided
      if (userId) {
        await pool.query('UPDATE users SET poster_url = ? WHERE id = ?', [result.imageUrl, userId]);
      }

      res.json({ 
        success: true, 
        message: "AI Poster generated successfully!",
        posterUrl: result.imageUrl,
        prompt: result.prompt
      });
    } else {
      res.status(500).json({ error: "Failed to generate poster." });
    }

  } catch (err) {
    console.error("AI Generation Error:", err);
    res.status(500).json({ error: "The AI engine encountered an error generating your poster." });
  }
});

export default router;
