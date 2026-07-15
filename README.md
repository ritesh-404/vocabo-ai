# Vocabo AI

A dark-themed, AI-assisted vocabulary and pronunciation trainer. Type any word, choose whether you want its **meaning** or its **pronunciation**, and get a clean, card-based breakdown with audio playback, synonyms, Hindi translations, example sentences, and syllable-level phonetics — all saved to a searchable history so you can revisit anything you've looked up.

Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

---

## Features

- **Word lookup cards** — word, part of speech, IPA phonetics, and a tap-to-pronounce speaker icon (American English, via the Web Speech API)
- **English meanings** — 4–5 synonyms as clickable chips, plus a primary definition
- **Hindi meanings** — 4–5 Hindi translations in Devanagari, each with its own speaker icon
- **Example sentences** — 4–5 sentences per word, each with a speaker icon in place of a bullet point so you can hear the word in context
- **Pronunciation mode** — syllable-by-syllable breakdown, stress marking, a plain-English "sounds like" respelling, and a rhyming words list
- **History sidebar** — every past lookup, grouped by date, instantly reopenable
- **My Vocabulary** — star words to build a personal saved list, separate from general history
- **Flashcards & quiz mode** — review saved words with spaced repetition and auto-generated multiple-choice quizzes
- **Daily streak tracker**, **Word of the Day**, **dark/light theme toggle**, **keyboard shortcuts** (`/` to search, `Cmd/Ctrl+K` for command palette)
- Fully client-side history and vocabulary storage via IndexedDB — your data stays on your device

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14+ (App Router), TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Icons | lucide-react |
| Animation | Framer Motion |
| State | Zustand |
| Storage | IndexedDB (via `idb`) |
| Speech | Web Speech API (built into the browser) |

### Data sources (all free, no API key required)

- [Free Dictionary API](https://dictionaryapi.dev/) — definitions, IPA, example sentences
- [Datamuse API](https://www.datamuse.com/api/) — synonyms, antonyms, rhymes
- [MyMemory Translation API](https://mymemory.translated.net/) — Hindi translations
- Anthropic API (`claude-sonnet-4-6`) — optional fallback for words the dictionary doesn't recognize (requires your own API key, see below)

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, pnpm, or yarn

### Installation

```bash
git clone https://github.com/yourusername/vocabo-ai.git
cd vocabo-ai
npm install
```

### Environment variables

Only required if you're using the optional AI fallback for unrecognized words. Create a `.env.local` file in the project root:

```bash
ANTHROPIC_API_KEY=your_key_here
```

The core app (dictionary lookups, synonyms, rhymes, Hindi translations, TTS) works with zero configuration and zero keys.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment

The app is a standard Next.js project, so it deploys cleanly on [Vercel](https://vercel.com) with zero config:

1. Push this repo to GitHub
2. Import the repo in Vercel
3. Add `ANTHROPIC_API_KEY` under Project Settings → Environment Variables if you're using the AI fallback
4. Deploy

No database or backend setup needed — all user data (history, saved words, streaks) lives in the visitor's own browser via IndexedDB.

---

## Project Structure

```
app/
  layout.tsx
  page.tsx
  api/ai-fallback/route.ts
components/
  WordCard/
  InputBar/
  Sidebar/
  Flashcards/
  ui/
lib/
  api/            # dictionary, datamuse, translate wrappers
  phonetics/      # IPA-to-plain-English + syllable splitting
  storage/        # IndexedDB setup
  speech/         # Web Speech API wrapper
```

---

## Roadmap / Known Limitations

- Pronunciation "scoring" is intentionally not implemented — the app lets you record and compare your voice to the reference audio, but does not claim to grade accuracy
- Hindi translations rely on a free translation API and may occasionally be imprecise for idiomatic or slang words
- History and saved vocabulary are per-browser/per-device — there's no account system or cross-device sync yet

---

## License

MIT — free to use, modify, and share.