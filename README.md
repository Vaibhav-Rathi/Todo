<p align="center">
  <img src="public/favicon.svg" alt="Todo app logo" width="120" />
</p>

# Todo

A colorful, single-page todo app built with React and Tailwind CSS. Tasks are stored in the browser, so your list survives a page reload — no backend required.

## Features

- **Add tasks** — type a task and press Enter or click *Add*. Whitespace-only tasks are rejected.
- **Complete tasks** — tick the checkbox to mark a task done; completed tasks are shown struck through.
- **Inline editing** — double-click a task's text (or click the ✎ button) to rename it. Press Enter to save, Escape to cancel; an empty edit keeps the previous name.
- **Delete tasks** — the ✕ button on each row.
- **Filters** — switch between `all`, `active` and `completed` views, each with its own empty state.
- **Progress bar** — shows how many tasks are done versus left.
- **Clear done** — removes every completed task in one click.
- **Colorful accents** — each task gets a stable rainbow accent derived from its id, so colors don't jump around when items are added or removed.
- **Motion, with respect** — animated gradient background and floating blobs, all disabled under `prefers-reduced-motion: reduce`.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) | UI |
| [Vite 8](https://vite.dev) | Dev server and build |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling (via the `@tailwindcss/vite` plugin) |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Linting |

## Getting started

Requires [Node.js](https://nodejs.org) `^20.19.0` or `>=22.12.0`.

```bash
npm install
npm run dev        # dev server on http://localhost:5173
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the built bundle locally |
| `npm run lint` | Run oxlint over the project |

## Project structure

```
.
├── index.html          # HTML entry point, mounts #root
├── public/             # Static assets (favicon, icon sprite)
├── src/
│   ├── main.jsx        # React root, renders <App /> in StrictMode
│   ├── App.jsx         # The whole app: state, editing, filters, UI
│   └── index.css       # Tailwind import + custom animations
├── vite.config.js      # React and Tailwind plugins
└── .oxlintrc.json      # Linter configuration
```

## Data storage

Todos are kept in `localStorage` under the key `todos` as a JSON array of `{ id, title, done }` objects, with `crypto.randomUUID()` generating each id. To start fresh, delete `todos` from Local Storage in your browser's dev tools (Application → Local Storage).

## Keyboard shortcuts

| Key | Where | Action |
| --- | --- | --- |
| `Enter` | New task input | Add the task |
| `Enter` | Edit field | Save the new name |
| `Escape` | Edit field | Discard the change |
