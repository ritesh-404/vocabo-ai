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


## Known Limitations

- Pronunciation "scoring" is intentionally not implemented — the app lets you record and compare your voice to the reference audio, but does not claim to grade accuracy
- Hindi translations rely on a free translation API and may occasionally be imprecise for idiomatic or slang words
- History and saved vocabulary are per-browser/per-device — there's no account system or cross-device sync yet

---

## License

MIT — free to use, modify, and share.