# Kindly

Kindly is a Duolingo-like language learning scaffold built with Next.js App Router, TypeScript, and Tailwind CSS. The visual style is soft and welcoming while lesson text gradually becomes subtly unsettling.

## Project structure

```text
.
├── app/
│   ├── layout.tsx            # Global app shell + metadata
│   ├── page.tsx              # Homepage/branding
│   ├── globals.css           # Tailwind and base styles
│   ├── login/page.tsx        # Mock login flow
│   ├── signup/page.tsx       # Mock signup flow
│   └── lesson/page.tsx       # Lesson screen entry
├── components/
│   ├── LessonCard.tsx        # Core lesson interactions (choices, hearts, streak)
│   └── Mascot.tsx            # Reactive mascot placeholder
├── data/
│   └── lessons.json          # Local lesson content with escalating weirdness
├── lib/
│   └── types.ts              # Lesson TypeScript types
├── tailwind.config.ts        # Tailwind theme setup
└── package.json              # Scripts + dependencies
```

## Features included

- Friendly homepage branding for **Kindly**.
- Mock login and signup pages.
- One-at-a-time lesson flow with multiple choice answers.
- Correct/incorrect answer feedback.
- Hearts/lives counter.
- Daily streak tracking via `localStorage`.
- Mascot placeholder reactions (emoji + text).
- Local JSON lessons with 10 escalating example sentences.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## Notes

- Auth is mocked using links, no backend integration yet.
- Lessons are static JSON to keep development local/offline.
- The unsettling tone appears only in sentence content and micro-copy.
