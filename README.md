# Todo

A small, colorful todo app built with React and Tailwind CSS. Tasks are stored in
the browser's `localStorage`, so they survive a page reload — there is no backend.

## Features

- **Add, complete and delete tasks** — type a task and press `Add` (or `Enter`).
- **Inline editing** — double-click a task (or click the ✎ button) to rename it.
  Press `Enter` to save, `Escape` to cancel. Empty titles are ignored and the
  previous title is kept.
- **Filters** — switch between `all`, `active` and `completed`.
- **Progress bar** — shows how many tasks are done and how many are left.
- **Clear done** — removes every completed task in one click.
- **Colorful accents** — every task gets a stable color derived from its id, so
  the same task keeps its color when items are added, removed or re-filtered.
- **Persistent storage** — the list is saved to `localStorage` under the key
  `todos`.
- **Animated and accessible** — animated gradient and blob backgrounds, plus a
  `prefers-reduced-motion` fallback that disables them.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | UI |
| [Vite](https://vite.dev/) | Dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling (via `@tailwindcss/vite`) |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) | Linting |

## Getting started

You need Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8).

```bash
git clone https://github.com/Vaibhav-Rathi/Todo.git
cd Todo
npm install
npm run dev
```

Vite prints a local URL (by default <http://localhost:5173>) — open it in your
browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot module replacement. |
| `npm run build` | Build the production bundle into `dist/`. |
| `npm run preview` | Serve the built `dist/` bundle locally. |
| `npm run lint` | Run oxlint over the project. |

## Project structure

```
.
├── index.html          # HTML entry point, mounts /src/main.jsx
├── public/             # Static assets (favicon.svg, icons.svg)
├── src/
│   ├── main.jsx        # React root, renders <App />
│   ├── App.jsx         # The todo app: state, filters, editing, UI
│   └── index.css       # Tailwind import + keyframe animations
├── vite.config.js      # Vite plugins: React and Tailwind
└── .oxlintrc.json      # Linter configuration
```

## How the data is stored

Tasks are kept in React state and mirrored to `localStorage` on every change:

```json
[{ "id": "…", "title": "Buy milk", "done": false }]
```

Clearing your browser's site data (or the `todos` key) resets the list.

## License

No license file is included in this repository.
