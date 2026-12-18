# Todo

A colorful, single-page todo app built with **React 19**, **Vite** and **Tailwind CSS v4**.

Everything lives in the browser — todos are persisted to `localStorage`, so there is no backend to set up.

## Features

- ➕ **Add todos** — type a task and press *Add* (or hit Enter). Empty / whitespace-only titles are ignored.
- ✅ **Toggle completion** — check a task off; completed items get struck through and dimmed.
- ✏️ **Inline editing** — double-click a task (or use the pencil button) to rename it.
  - `Enter` saves the new title, `Escape` discards the edit.
  - Blurring the field also saves; clearing the field keeps the previous title.
- 🗑️ **Delete** a single todo, or **Clear done** to remove all completed todos at once.
- 🔍 **Filters** — view `all`, `active` or `completed` todos, each with its own empty state.
- 📊 **Progress summary** — shows how many todos are done vs. left, with a gradient progress bar.
- 🌈 **Deterministic colors** — each todo gets an accent color derived from a hash of its id, so colors stay stable across reloads, filters and deletions.
- 💾 **Persistence** — state is saved under the `todos` key in `localStorage` and restored on load (corrupt data falls back to an empty list).
- ♿ **Accessibility & polish** — labelled checkbox/edit/delete controls, keyboard-friendly editing, visible focus styles, and `prefers-reduced-motion` support that disables the background/blob/list animations.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) | UI components and state |
| [Vite](https://vite.dev) | Dev server and production build |
| [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`) | Styling, gradients and layout |
| [Oxlint](https://oxc.rs) | Linting (React + Oxc plugins) |

## Getting started

Requires Node.js 20.19+ (or 22.12+) and npm.

```bash
# install dependencies
npm install

# start the dev server with HMR (http://localhost:5173)
npm run dev

# build for production into dist/
npm run build

# preview the production build locally
npm run preview

# lint the source
npm run lint
```

## Project structure

```
.
├── index.html          # HTML entry point, mounts #root
├── vite.config.js      # Vite config: React + Tailwind CSS plugins
├── .oxlintrc.json      # Lint rules (react, oxc)
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx        # React root render
    ├── App.jsx         # The whole todo app (state, filters, editing, UI)
    └── index.css       # Tailwind import + custom keyframe animations
```

### How it works

- `src/App.jsx` keeps all state in a single `App` component:
  `todos`, the new-task `text`, the active `filter`, and the inline-editing
  `editingId` / `draft` pair.
- `loadTodos()` reads and safely parses `localStorage`; a `useEffect` writes the
  list back whenever it changes.
- `FILTERS`, `ACCENTS`, `FILTER_STYLES` and `EMPTY_STATES` are plain lookup maps
  that drive filtering, per-item colors, filter button styling and the empty state
  for each view.
- `src/index.css` defines the three custom animations (`gradient-pan`,
  `blob-float`, `pop-in`) used by the background, floating blobs and list items.

## Data model

Each todo is a small object:

```js
{ id: "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed", title: "Buy milk", done: false }
```

Ids are generated with `crypto.randomUUID()`.
