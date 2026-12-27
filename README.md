# Todo

A small, colorful todo app built with React and Vite. Every task gets its own color accent, and everything you do is saved in your browser.

## Features

- ➕ Add tasks from the input at the top (empty or whitespace-only titles are ignored)
- ✅ Check tasks off, or delete them with the ✕ button
- ✎ Inline editing — double-click a task (or click the ✎ button), press **Enter** to save or **Escape** to cancel. Clearing the title and saving keeps the previous one.
- 🔍 Filter by **all**, **active** or **completed**, each with its own empty state
- 📊 Live progress bar with "done" and "left" counts, plus a **Clear done** button
- 🌈 Deterministic color accents — a task's accent is derived from its id, so colors stay stable when items are added, removed or re-filtered
- 💾 Tasks are persisted to `localStorage` under the `todos` key, so they survive a refresh
- ♿ Accessible controls with descriptive `aria-label`s and reduced-motion support for the background animations

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) | UI |
| [Vite](https://vite.dev) | Dev server and build |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling (via `@tailwindcss/vite`) |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Linting |

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Vite prints a local URL (usually <http://localhost:5173>) — open it to use the app.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the built `dist/` bundle locally |
| `npm run lint` | Run oxlint over the project |

## Project structure

```
.
├── index.html          # HTML entry point, mounts #root
├── public/             # Static assets (favicon, icon sprite)
├── src
│   ├── main.jsx        # Bootstraps React into #root
│   ├── App.jsx         # All app state and UI (todos, filters, inline editing)
│   └── index.css       # Tailwind import + custom keyframe animations
└── vite.config.js      # Vite plugins: React and Tailwind
```

## How it works

`src/App.jsx` holds the whole app. Todo state lives in a single `todos` array (`{ id, title, done }`),
loaded from `localStorage` on start and written back on every change. The comment blocks in that file
describe the two less obvious pieces:

- **Color accents** — `accentFor(id)` hashes a task id and picks from the `ACCENTS` palette.
- **Edit cancellation** — the `discarded` ref lets `saveEdit` skip the value an Escape keypress
  told it to throw away, even though the input's blur handler still fires.
