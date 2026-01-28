# USTEM Mentor Academy

A web-based platform for teaching robotics and engineering to USTEM mentor teams across Central Asia. Built with React, TypeScript, and Vite.

## What's Inside

- **Interactive Lessons** - Structured courses in FTC Java with quizzes
- **Code Examples** - Production-ready Java patterns (motor control, precision movement, autonomous pathfinding)
- **Engineering Reference** - Hardware specs, motor capabilities, power calculations
- **Build Guides** - Step-by-step assembly instructions (drivetrain, arm, claw, etc.)
- **AI Chat** - Ask questions about code and concepts (context-aware to current lesson)
- **Multilingual** - English, Russian, Kazakh support
- **Dark Mode** - Built-in light/dark theme toggle

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding a New Lesson

Edit `/data/lessons.ts`:

```typescript
{
  id: 'pid-tuning',
  title: { en: 'PID Tuning Guide', ru: 'Настройка PID', kz: 'PID Реттеу' },
  category: 'pid',
  level: 'Intermediate',
  estimatedMinutes: 60,
  tags: ['#PIDLoop', '#Control', '#Tuning'],
  sections: [
    {
      heading: { en: 'What is PID?', ru: 'Что такое PID?', kz: 'PID дегеніміз не?' },
      content: { en: 'Proportional-Integral-Derivative...', ... }
    }
  ],
  quiz: [
    {
      id: 'pid-q1',
      question: { en: 'Define P in PID...', ... },
      options: {
        en: ['Proportional gain', 'Power level', 'Position error'],
        ru: ['Коэффициент пропорциональности', 'Уровень мощности', 'Ошибка позиции'],
        kz: ['Пропорционалды коэффициент', 'Қуат деңгейі', 'Орын қатесі']
      },
      correctIndex: 0,
      explanation: { en: 'P controls...', ... }
    }
  ]
}
```

## AI Setup

Add this to `.env.local`:

```
VITE_GEMINI_API_KEY=your_gemini_key_here
```

The API key is used server-side only (`/pages/api/ask-ai.ts`), never exposed to the client.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.2.0 | UI framework |
| TypeScript | 5.8.2 | Type safety |
| Vite | 6.4.1 | Build tool |
| Tailwind CSS | 3.x | Styling |
| Lucide React | Icons | Beautiful SVG icons |
| highlight.js | Code | Syntax highlighting |
| html2pdf.js | PDF export | Download lessons as PDF |

## Project Structure

```
/
├── pages/              # Main page components
│   ├── Vault.tsx      # Learning hub (lessons, specs, builds, AI)
│   ├── Dashboard.tsx  # Overview + timer (13 days to Feb 10)
│   ├── Courses.tsx    # Course browser
│   └── ...            # Other pages
├── data/              # Centralized data
│   ├── lessons.ts     # Lesson content (2 complete lessons)
│   ├── specs.ts       # Engineering specifications
│   └── builds.ts      # Build guides
├── components/        # Reusable components
├── services/          # Business logic (auth, database)
├── App.tsx           # Main app wrapper
└── index.tsx         # Entry point
```

## Features Implemented

| Feature | Status | Details |
|---------|--------|---------|
| Lesson System | ✅ | 2 complete lessons (Motor Control, Encoders) |
| Quizzes | ✅ | Interactive with instant scoring |
| Code Syntax | ✅ | Java, Python, JavaScript highlighted |
| PDF Export | ✅ | Download any lesson as PDF |
| Copy Code | ✅ | One-click clipboard copy |
| AI Chat | ✅ | Secure backend API (no exposed keys) |
| i18n Support | ✅ | 3 languages (en/ru/kz) |
| Dark Mode | ✅ | Light/dark theme toggle |
| Progress Tracking | ⏳ | Planned feature |
| Student Accounts | ⏳ | Planned feature |
| Mentor Dashboard | ⏳ | Planned feature |

## Common Tasks

**Change language:** Click language selector in app header
**Toggle theme:** Click sun/moon icon in header
**Add lesson:** Edit `/data/lessons.ts`, restart dev server
**Modify quiz:** Edit quiz array in lesson object
**Update engineering specs:** Edit `/data/specs.ts`
**Add build guide:** Edit `/data/builds.ts`
**Fix code example:** Find section with `code` property, update content

## Deployment

### Netlify / Vercel

```bash
npm run build
# Deploy the 'dist' folder
```

### Self-Hosted

```bash
npm run build
# Upload 'dist' folder to your server
# Serve with any static HTTP server (nginx, Apache, etc)
```

### Environment Variables

Set these in your hosting platform's dashboard:
- `VITE_GEMINI_API_KEY` - Google Gemini API key
- Any other API keys needed by your services

## Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Lesson not appearing?**
- Check id matches in Vault.tsx state
- Restart dev server
- Verify data structure in /data/lessons.ts

**Quiz not scoring?**
- Verify `correctIndex` matches answer position
- Check quiz object has all required fields
- Look at browser console for errors

**AI chat not working?**
- Verify VITE_GEMINI_API_KEY is set
- Check `/pages/api/ask-ai.ts` exists
- Review API key permissions on Google Console

**Code highlighting broken?**
- Ensure language is supported by highlight.js
- Check code block has proper language attribute
- Clear browser cache and reload

## Need Help?

1. Check existing lesson structure in `/data/lessons.ts`
2. Review Vault.tsx for how data is rendered
3. Look at `/pages/api/ask-ai.ts` for AI implementation
4. Check TypeScript errors: `npm run dev` will show them

---

**Made for USTEM mentors. Built with React. Powered by great libraries.**
