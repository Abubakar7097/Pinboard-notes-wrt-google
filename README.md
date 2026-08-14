# Pinboard

A sticky-notes app built with React + Vite. Add notes by typing or speaking,
they're pinned to a corkboard-style masonry layout, and everything persists
in the browser's `localStorage`.

## Features

- Add and delete notes (`useState` array in `App.jsx`, persisted via a `useLocalStorage` hook)
- Notes survive page reloads and browser restarts — no backend needed
- Responsive masonry layout using CSS `column-count` (1–4 columns by screen size)
- Drop-in entrance animation and a pulsing mic indicator, both plain CSS
- **Voice-to-text**: click **Speak**, talk, and the transcript streams live into the note field

## Tech stack

- React 18 + Vite 5
- Plain CSS (design tokens in `src/index.css`), no Tailwind
- Browser `localStorage` API
- Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)

---

## Setup — Windows

### 1. Install Node.js

Download the **LTS** installer from [nodejs.org](https://nodejs.org) and run
it. Verify in Command Prompt or PowerShell:

```powershell
node -v
npm -v
```

### 2. Unzip the project

Extract `pinboard-notes.zip` anywhere, e.g. `C:\Users\<you>\Projects\pinboard-notes`.

### 3. Install dependencies and run

```powershell
cd C:\Users\<you>\Projects\pinboard-notes
npm install
npm run dev
```

Vite opens the app automatically at `http://localhost:5173`.

No `.env` setup is required — this app has no external API dependency.

### 4. Build for production (optional)

```powershell
npm run build
npm run preview
```

---

## Project structure

```
pinboard-notes/
├── src/
│   ├── components/
│   │   ├── NoteForm.jsx       # textarea, mic button, submit
│   │   ├── NoteCard.jsx       # single note, delete button
│   │   └── NoteBoard.jsx      # masonry layout + empty state
│   ├── hooks/
│   │   ├── useLocalStorage.js # generic persisted-state hook
│   │   └── useSpeechToText.js # Web Speech API wrapper
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css              # design tokens + all styling
├── index.html
├── package.json
└── vite.config.js
```

## Notes on the voice-to-text challenge

`useSpeechToText.js` wraps the browser's native `SpeechRecognition` API
(no external service, no API key). It's set to `continuous: true` and
`interimResults: true`, so speech is transcribed as you talk rather than
only after you stop. `NoteForm.jsx` streams that transcript straight into
the textarea, so you can keep editing by hand after speaking.

**Browser support**: Chrome and Edge support this natively (prefixed as
`webkitSpeechRecognition`). Firefox and Safari currently don't implement it
— the app detects this and hides the mic button with a note instead of
breaking, so typing still works everywhere.

## Troubleshooting

- **Mic button missing** — your browser doesn't support the Web Speech API.
  Use Chrome or Edge, or just type instead.
- **"Microphone access was blocked"** — check the browser's site
  permissions (padlock icon in the address bar) and allow microphone
  access, then reload.
- **Notes disappeared** — `localStorage` is per-browser-profile and
  per-origin. Notes won't carry over between browsers, incognito windows,
  or if the port/domain changes.
