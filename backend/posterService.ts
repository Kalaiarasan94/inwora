import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

interface PosterData {
  shopName: string;
  tagline: string;
  address: string;
  phone: string;
  gold24: string;
  gold22: string;
  gold18: string;
  silver: string;
  theme: string;
  logoPath?: string;
}

const TEMPLATES = {
  'Gold Royal': 'gold-royal.jpg',
  'Black Luxury': 'black-luxury.jpg',
  'Wedding Collection': 'wedding-collection.jpg',
  'Festival Offer': 'festival-offer.jpg',
  'Premium Diamond': 'premium-diamond.jpg',
};

export const generatePoster = async (data: PosterData) => {
  const { 
    shopName, tagline, address, phone, 
    gold24, gold22, gold18, silver, 
    theme, logoPath 
  } = data;

  const uploadsDir = path.resolve('uploads');
  const templatesDir = path.join(uploadsDir, 'templates');
  const generatedDir = path.join(uploadsDir, 'generated-posters');

  // Ensure generated directory exists
  if (!fs.existsSync(generatedDir)) {
    fs.mkdirSync(generatedDir, { recursive: true });
  }

  const templateName = TEMPLATES[theme as keyof typeof TEMPLATES] || 'gold-royal.jpg';
  const templatePath = path.join(templatesDir, templateName);

  // Check if template exists, if not create a fallback luxury background
  let background;
  let bgWidth = 1080;
  let bgHeight = 1350;

  if (fs.existsSync(templatePath)) {
    background = sharp(templatePath);
    try {
      const metadata = await background.metadata();
      bgWidth = metadata.width || 1080;
      bgHeight = metadata.height || 1350;
    } catch (e) {
      console.error("Error reading metadata, using defaults", e);
    }
  } else {
    console.log(`Template not found at ${templatePath}, using fallback background.`);
    background = sharp({
      create: {
        width: bgWidth,
        height: bgHeight,
        channels: 4,
        background: theme.includes('Black') ? { r: 10, g: 10, b: 10, alpha: 1 } : { r: 184, g: 134, b: 11, alpha: 1 }
      }
    });
  }

  // Prepare SVG for text overlays
  const svgText = `
    <svg width="${bgWidth}" height="${bgHeight}">
      <style>
        .title { fill: #FFD700; font-size: 80px; font-weight: bold; font-family: 'serif'; text-anchor: middle; }
        .tagline { fill: #FFFFFF; font-size: 40px; font-style: italic; font-family: 'serif'; text-anchor: middle; }
        .rates-box { fill: rgba(0,0,0,0.6); }
        .rate-label { fill: #FFD700; font-size: 30px; font-weight: bold; font-family: 'sans-serif'; }
        .rate-value { fill: #FFFFFF; font-size: 30px; font-family: 'sans-serif'; }
        .contact { fill: #FFFFFF; font-size: 25px; font-family: 'sans-serif'; text-anchor: middle; }
      </style>
      
      <!-- Shop Name -->
      <text x="50%" y="150" class="title">${shopName.toUpperCase()}</text>
      
      <!-- Tagline -->
      <text x="50%" y="210" class="tagline">${tagline}</text>
      
      <!-- Rates Box -->
      <rect x="100" y="850" width="880" height="250" rx="20" class="rates-box" />
      
      <text x="150" y="910" class="rate-label">Today's Gold &amp; Silver Rates</text>
      
      <text x="150" y="970" class="rate-label">24K Gold:</text>
      <text x="350" y="970" class="rate-value">₹${gold24}/gm</text>
      
      <text x="150" y="1020" class="rate-label">22K Gold:</text>
      <text x="350" y="1020" class="rate-value">₹${gold22}/gm</text>
      
      <text x="600" y="970" class="rate-label">18K Gold:</text>
      <text x="800" y="970" class="rate-value">₹${gold18}/gm</text>
      
      <text x="600" y="1020" class="rate-label">Silver:</text>
      <text x="800" y="1020" class="rate-value">₹${silver}/10gm</text>
      
      <!-- Contact Info -->
      <text x="50%" y="1200" class="contact">${address}</text>
      <text x="50%" y="1240" class="contact">Phone: ${phone}</text>
    </svg>
  `;

  const composites: any[] = [
    {
      input: Buffer.from(svgText),
      top: 0,
      left: 0,
    }
  ];

  // Add logo if provided
  if (logoPath && fs.existsSync(logoPath)) {
    const logoBuffer = await sharp(logoPath)
      .resize(150, 150, { fit: 'inside' })
      .toBuffer();
    
    composites.push({
      input: logoBuffer,
      top: 50,
      left: Math.floor(bgWidth / 2) - 75,
    });
  }

  const outputFileName = `poster-${uuidv4()}.png`;
  const outputPath = path.join(generatedDir, outputFileName);

  await background
    .composite(composites)
    .png()
    .toFile(outputPath);

  return {
    success: true,
    imageUrl: `/uploads/generated-posters/${outputFileName}`,
    prompt: `You are an expert luxury jewellery advertisement designer.
Create a premium jewellery marketing poster.
Business Name: ${shopName}
Tagline: ${tagline}
Address: ${address}
Phone: ${phone}
Today's Rates:
24K Gold ₹${gold24} per gram
22K Gold ₹${gold22} per gram
18K Gold ₹${gold18} per gram
Silver ₹${silver} per 10 grams
Requirements:
Luxury gold and black theme
Premium jewellery photography
Elegant typography
Social media ready
Professional advertising layout
Display all rates clearly
Show logo prominently
High-end commercial quality
Instagram and WhatsApp optimized`
  };
};
