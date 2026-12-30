# Todo

A small, colorful todo app built with React and Vite. Tasks are saved in the browser, so they survive a page reload — no backend required.

## Features

- **Add todos** — the Add button stays disabled until you type something.
- **Check off todos** — toggle a task as done or not done.
- **Edit inline** — double-click a task (or click the ✎ button) to rename it. `Enter` or clicking away saves, `Escape` cancels, and an empty title keeps the previous one.
- **Delete todos** — remove a single task with ✕.
- **Filters** — switch between *All*, *Active* and *Completed*.
- **Clear done** — remove every completed task at once.
- **Progress** — counters for done / left plus a progress bar.
- **Local persistence** — todos are stored in `localStorage` under the `todos` key.
- **Colorful by design** — every task gets a stable accent color derived from its id, over an animated gradient background. Animations are disabled when the browser requests `prefers-reduced-motion`.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) | UI |
| [Vite 8](https://vite.dev) | Dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/vite`) | Styling |
| [oxlint](https://oxc.rs) | Linting |

## Getting started

You need [Node.js](https://nodejs.org) 20.19+ (or 22.12+) and npm.

```bash
git clone https://github.com/Vaibhav-Rathi/Todo.git
cd Todo
npm install
```

Start the dev server:

```bash
npm run dev
```

Vite prints a local URL (usually <http://localhost:5173>) — open it in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot module replacement |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the built `dist/` bundle locally |
| `npm run lint` | Lint the project with oxlint |

## Project structure

```
.
├── index.html           # HTML entry point
├── vite.config.js       # Vite config (React + Tailwind plugins)
├── .oxlintrc.json       # oxlint config
├── public/
│   ├── favicon.svg      # Site icon
│   └── icons.svg        # SVG icon sprite
└── src/
    ├── main.jsx         # React root, mounts <App />
    ├── App.jsx          # All app state and UI
    └── index.css        # Tailwind import + custom animations
```

## Notes

- Everything lives in `src/App.jsx`: state, filters, inline editing and the matching UI. There is no router and no global state library.
- Accent colors are chosen by hashing each todo's id, so colors stay put while you add, delete or filter tasks.
- Data is per browser. Clearing site data (or `localStorage`) resets the list.
