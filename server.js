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
    const essentialPrompt = `Create a calm, supportive image for a program about managing anxiety-related eating. The image should feature:
- A journey of healing and self-compassion theme
- Colors: Purple (#667eea) and Pink (#764ba2) gradients
- Modern, minimalist style with natural elements
- Include subtle elements like: peaceful nature (leaves, calm waters), gentle upward growth, hearts, light
- Visual metaphor of breaking free from cycles
- No text on the image, just visual elements
- 800x600 resolution concept
- Calming, supportive tone - suitable for a wellness page`;

    const premiumPrompt = `Create a powerful, empowering image for an advanced program about managing anxiety and emotional eating. The image should feature:
- A breakthrough/freedom theme with premium, exclusive feel
- Colors: Gold and Orange gradients (#f093fb to #f5576c)
- Modern, sophisticated style with elements of strength
- Include subtle elements like: rising sun, growth/metamorphosis, wings, transformation, light breaking through
- Visual metaphor of liberation and mastery
- No text on the image, just visual elements
- 800x600 resolution concept
- Inspiring, empowering tone - suitable for a premium wellness program`;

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
