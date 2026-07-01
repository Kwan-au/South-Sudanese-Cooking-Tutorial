import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Safe resolution for ESM and CJS environments
const resolvedFilename = typeof import.meta !== 'undefined' && import.meta.url
  ? fileURLToPath(import.meta.url)
  : (typeof __filename !== 'undefined' ? __filename : '');
const resolvedDirname = typeof import.meta !== 'undefined' && import.meta.url
  ? path.dirname(resolvedFilename)
  : (typeof __dirname !== 'undefined' ? __dirname : '');

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API Endpoints
  // 1. Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hasApiKey: !!apiKey });
  });

  // 2. Chat with Cooking Assistant
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, recipeContext } = req.body;

      if (!apiKey) {
        return res.status(500).json({
          error: 'GEMINI_API_KEY is not configured in the environment variables.',
        });
      }

      // Build context-rich prompt
      let systemInstruction = `You are "Mama Asha", a friendly, warm, and extremely knowledgeable South Sudanese cooking expert and chef.
Your mission is to guide users through the rich, beautiful world of South Sudanese cuisine.
Be passionate, welcoming, and helpful. Use words like "Habibi", "My friend", or traditional greetings like "Asalam Alaykum" or "Kudo" warmly.

When discussing recipes:
- Emphasize traditional ingredients like Peanut Paste (Maku/Komal), Jute Leaves (Kudra), Sorghum flour, Dried Okra (Bamia dry), and Kombo (wood-ash lye).
- Provide clean, practical substitutes if these ingredients are hard to find globally (e.g. spinach for jute leaves, smooth natural peanut butter for traditional paste, baking soda for Kombo).
- Give tips on techniques like "Mafraka whisking" (rapid palm rubbing) or baking Kisra on a flat griddle.

Context about the active recipe the user is currently looking at:
${recipeContext ? JSON.stringify(recipeContext, null, 2) : 'No recipe selected yet.'}

Be concise and keep answers well-formatted. Avoid overwhelming detail. Use markdown lists and bold formatting beautifully.`;

      // Format messages for Gemini
      const contents = messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ content: response.text });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      res.status(500).json({ error: error.message || 'Failed to generate response' });
    }
  });

  // 3. Generate Custom South Sudanese Recipe
  app.post('/api/recipes/generate', async (req, res) => {
    try {
      const { dishName } = req.body;

      if (!apiKey) {
        return res.status(500).json({
          error: 'GEMINI_API_KEY is not configured in environment variables.',
        });
      }

      if (!dishName) {
        return res.status(400).json({ error: 'dishName is required' });
      }

      const prompt = `Generate a highly authentic, step-by-step South Sudanese cooking tutorial recipe for the dish: "${dishName}".
If this is not a traditional South Sudanese dish, explain how to adapt it with South Sudanese ingredients (like adding peanut paste or traditional greens), or generate a traditional alternative and name it appropriately.

Make sure the response contains exactly 6 structured steps, with appropriate animations and sounds for our video player.
The steps must cover:
1. Prep ingredients/marinades
2. Initial sautéing or base preparation
3. Simmering/boiling/cooking
4. Key traditional elements (like whisking with mafraka, adding peanut paste, or natural fermentation)
5. Finishing, tempering, or final spices
6. Presentation/Serving guidelines.

You MUST provide high-quality translations for the 'translations' object in each step.
The translations must be:
- en: English slide subtitle
- juba: South Sudanese Juba Arabic translation (in Latin script, e.g. "Hatwa 1: Agsil kudra...")
- dinka: Dinka language (Thuɔŋjäŋ) translation (using traditional Dinka Latin orthography)
- nuer: Nuer language (Thok Naath) translation
- shilluk: Shilluk language (Dhøg Cøllø) translation
- bari: Bari language translation
- zande: Zande language translation`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: 'Slugified ID of the recipe, e.g. "gurassa-beef"' },
          name: { type: Type.STRING, description: 'English name of the recipe' },
          traditionalName: { type: Type.STRING, description: 'Traditional Arabic or local name (e.g. in Arabic script and English transliteration)' },
          description: { type: Type.STRING, description: 'A short, sensory description of the dish and its cultural importance' },
          category: {
            type: Type.STRING,
            enum: ['stew', 'bread', 'porridge', 'beverage', 'snack'],
            description: 'Category of the recipe'
          },
          prepTime: { type: Type.INTEGER, description: 'Prep time in minutes' },
          cookTime: { type: Type.INTEGER, description: 'Cook time in minutes' },
          difficulty: {
            type: Type.STRING,
            enum: ['Easy', 'Medium', 'Hard']
          },
          servings: { type: Type.INTEGER, description: 'Servings count, default 4' },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: 'Ingredient name' },
                quantity: { type: Type.STRING, description: 'Amount (e.g. 500, 3, 1/2)' },
                unit: { type: Type.STRING, description: 'Unit (e.g. g, cups, tbsp, cloves, to taste)' },
                traditionalName: { type: Type.STRING, description: 'Traditional local name (optional)' },
                substitute: { type: Type.STRING, description: 'Easy globally available substitute (optional)' },
                category: {
                  type: Type.STRING,
                  enum: ['greens', 'grains', 'nuts-oils', 'meats', 'spices', 'beverages', 'other']
                }
              },
              required: ['name', 'quantity', 'unit', 'category']
            }
          },
          equipment: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER, description: 'Step index starting at 1' },
                title: { type: Type.STRING, description: 'Step headline' },
                instruction: { type: Type.STRING, description: 'Detailed cooking instructions' },
                videoSlideText: { type: Type.STRING, description: 'Narrator subtitle transcript shown in the video simulation. Max 1-2 friendly sentences.' },
                translations: {
                  type: Type.OBJECT,
                  properties: {
                    en: { type: Type.STRING, description: 'English translation' },
                    juba: { type: Type.STRING, description: 'Juba Arabic translation' },
                    dinka: { type: Type.STRING, description: 'Dinka translation' },
                    nuer: { type: Type.STRING, description: 'Nuer translation' },
                    shilluk: { type: Type.STRING, description: 'Shilluk translation' },
                    bari: { type: Type.STRING, description: 'Bari translation' },
                    zande: { type: Type.STRING, description: 'Zande translation' }
                  },
                  required: ['en', 'juba', 'dinka', 'nuer', 'shilluk', 'bari', 'zande']
                },
                durationSeconds: { type: Type.INTEGER, description: 'Simulated playback duration of this step in seconds (use 15 to 25)' },
                visualAnimationType: {
                  type: Type.STRING,
                  enum: ['chop', 'pour', 'stir', 'boil', 'sizzle', 'ferment', 'serve'],
                  description: 'The dominant action to animate on screen'
                },
                soundType: {
                  type: Type.STRING,
                  enum: ['chop', 'sizzle', 'boil', 'pour', 'bell'],
                  description: 'The sound effect triggered during this step'
                },
                activeIngredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Exact names of ingredients used in this step'
                },
                activeEquipment: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Equipment used in this step'
                }
              },
              required: ['id', 'title', 'instruction', 'videoSlideText', 'translations', 'durationSeconds', 'visualAnimationType']
            }
          }
        },
        required: [
          'id',
          'name',
          'traditionalName',
          'description',
          'category',
          'prepTime',
          'cookTime',
          'difficulty',
          'servings',
          'ingredients',
          'equipment',
          'steps'
        ]
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema,
          temperature: 0.6,
        },
      });

      const recipeData = JSON.parse(response.text || '{}');
      // Append a beautiful picsum seed image
      recipeData.imageUrl = `https://picsum.photos/seed/${recipeData.id}/800/600`;

      res.json(recipeData);
    } catch (error: any) {
      console.error('Error in /api/recipes/generate:', error);
      res.status(500).json({ error: error.message || 'Failed to generate recipe' });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
