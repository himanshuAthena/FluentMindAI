# FluentMind AI

A speaking-first English coach for Hindi speakers — built to fix the real blocker: mentally
translating word-by-word. Everything runs in the browser with no backend and no accounts; the
AI layer talks to either Google's Gemini API or a local Ollama server, your choice.

## Features

AI Speaking Coach, Vocabulary Lab (spaced repetition), Think in English, Roleplay (12 personas),
Interview Practice (7 tracks), Story Builder, Mistake Journal, Progress analytics, Achievements,
and Settings (AI provider/voice/theme/data export).

## Getting started

```bash
npm install
npm run dev
```

Then set up an AI provider from **Settings → AI Model**:

- **Gemini (default, fastest)** — grab a free key from [Google AI Studio](https://aistudio.google.com/apikey)
  and paste it in. There's no backend here, so the key is used directly from your browser on every
  request — fine for personal/local use, but don't ship a build with a real key baked in if you ever
  deploy this publicly.
- **Ollama (fully local, no key)** — install [Ollama](https://ollama.com), pull a chat-capable model
  (`ollama pull llama3.2`), and make sure it's running (`ollama serve`) on `http://localhost:11434`.
  Slower than Gemini on modest hardware, but nothing leaves your machine.

Every other feature (vocabulary browsing/flashcards, mistake journal, progress, achievements) works
fully offline regardless of which provider you pick.

Speech recognition and synthesis use the browser's native Web Speech API — Chrome or Edge give
the best results.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run lint` — ESLint
- `npm run format` — Prettier
- `npm run preview` — preview the production build

## Tech stack

React 19, TypeScript (strict), Vite, Tailwind CSS v4, shadcn/ui, Framer Motion, React Router,
Zustand, React Hook Form + Zod, Dexie (IndexedDB), Recharts.

## Data & privacy

All data (vocabulary, mistakes, conversations, progress, achievements) lives in IndexedDB on
your device via Dexie; settings, your Gemini key (if set), and the local demo profile live in
localStorage. Nothing is uploaded to any server of ours — with Gemini selected, your spoken text
goes straight from your browser to Google to generate feedback, same as any other Gemini app.
Export/import/reset your data from **Settings → Your data**.
"# FluentMindAI" 
