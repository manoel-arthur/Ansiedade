import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Placeholder image generator
const generatePlaceholder = (color1, color2) => {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:${color1};stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:${color2};stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23grad)'/%3E%3C/svg%3E`;
};

// Image generation endpoint
app.post('/api/generate-images', async (req, res) => {
  try {
    const { userInfo } = req.body;

    // Always return placeholder images
    // These are beautiful SVG gradients that match our theme
    return res.json({
      essential: generatePlaceholder('%23667eea', '%23764ba2'),
      premium: generatePlaceholder('%23f093fb', '%23f5576c')
    });

    // TODO: Future enhancement - integrate with real image generation service
    // For now, placeholders provide a smooth user experience
  } catch (error) {
    console.error('Error in image generation endpoint:', error);
    // Always return working placeholders even if something goes wrong
    return res.json({
      essential: generatePlaceholder('%23667eea', '%23764ba2'),
      premium: generatePlaceholder('%23f093fb', '%23f5576c')
    });
  }
});

// Serve static files from dist in production
app.use(express.static('dist'));

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(new URL('./index.html', import.meta.url).pathname);
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
