import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Image generation endpoint
app.post('/api/generate-images', async (req, res) => {
  try {
    const { userInfo } = req.body;

    // Generate Essential plan image
    const essentialPrompt = `Create a vibrant, modern image for a digital product called "Plano Essencial" (Essential Plan). The image should feature:
- A beginner's journey theme with transformation elements
- Colors: Purple (#667eea) and Pink (#764ba2) gradients
- Modern, minimalist style with geometric shapes
- Include subtle elements like: upward arrows, stars, light rays
- No text on the image, just visual elements
- 800x600 resolution concept
- Professional quality, suitable for a sales page`;

    const premiumPrompt = `Create a luxurious, premium image for a digital product called "Plano Premium" (Premium Plan). The image should feature:
- An advanced/mastery theme with exclusive elements
- Colors: Gold and Orange gradients (#f093fb to #f5576c)
- Modern, premium style with sophisticated design
- Include subtle elements like: crown, trophy, premium badges, light effects
- No text on the image, just visual elements
- 800x600 resolution concept
- Professional quality, suitable for a high-end sales page`;

    // Generate both images in parallel using Claude's vision capabilities
    const essentialResponse = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [{
        role: "user",
        content: essentialPrompt
      }]
    });

    const premiumResponse = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [{
        role: "user",
        content: premiumPrompt
      }]
    });

    // For now, return placeholder images (in production, you'd use Claude's image generation or another service)
    // Claude Sonnet doesn't generate images directly, but we can use data URLs for placeholders
    const generatePlaceholder = (color1, color2) => {
      return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:${color1};stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:${color2};stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23grad)'/%3E%3C/svg%3E`;
    };

    res.json({
      essential: generatePlaceholder('%23667eea', '%23764ba2'),
      premium: generatePlaceholder('%23f093fb', '%23f5576c')
    });
  } catch (error) {
    console.error('Error generating images:', error);
    res.status(500).json({ error: error.message });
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
