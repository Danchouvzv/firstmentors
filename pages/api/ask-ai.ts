const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

interface RequestBody {
  code: string;
  question: string;
  language: 'en' | 'ru' | 'kz';
}

export async function POST(req: Request) {
  try {
    const { code, question, language } = await req.json() as RequestBody;

    if (!code || !question) {
      return new Response(JSON.stringify({ error: 'Missing code or question' }), { status: 400 });
    }

    if (!GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'GEMINI_API_KEY not configured' }), { status: 500 });
    }

    const systemPrompt = {
      en: 'You are an expert FTC robotics programmer. Explain code clearly and concisely.',
      ru: 'Вы опытный программист FTC-робототехники. Объясняйте код ясно и кратко.',
      kz: 'Сіз FTC робото-техникасының тәжірибелі программисісіз. Кодты ашық және қысқаша түсіндіріңіз.'
    }[language] || 'You are an expert FTC robotics programmer. Explain code clearly and concisely.';

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\nCode:\n\`\`\`java\n${code}\n\`\`\`\n\nQuestion: ${question}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 500
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Gemini API error:', error);
      return new Response(JSON.stringify({ error: 'Failed to get AI response' }), { status: response.status });
    }

    const data = await response.json();
    const answer = data.contents?.[0]?.parts?.[0]?.text || 'Unable to generate response';

    return new Response(JSON.stringify({ answer }), { status: 200 });
  } catch (error) {
    console.error('API error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
