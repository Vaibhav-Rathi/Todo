# Todo

A colorful, single-page todo app built with **React**, **Vite** and **Tailwind CSS**.
Tasks are saved in the browser's `localStorage`, so your list is still there when you come back —
no account, no backend, no setup beyond installing the dependencies.

![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- ➕ **Add tasks** — type a task and hit `Add` (or press Enter).
- ✅ **Toggle done** — check a task off to mark it complete.
- ✏️ **Inline editing** — double-click a task (or use the pencil button) to edit it in place.
  `Enter` saves, `Esc` cancels, and empty titles are ignored so a task always keeps a name.
- 🗑️ **Delete tasks** — remove a single task, or wipe all finished ones with `Clear done`.
- 🔎 **Filters** — view `all`, `active`, or `completed` tasks.
- 📊 **Progress** — see how many tasks are done/left plus a live progress bar.
- 🌈 **Colorful UI** — every task gets a stable accent color derived from its id, with
  animated gradient and floating-blob backgrounds.
- 💾 **Persistence** — tasks survive page reloads via `localStorage`.
- ♿ **Accessible & responsive** — labelled controls, keyboard-friendly editing, reduced-motion
  support, and a mobile-friendly layout.

## Tech Stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | UI components and state |
| [Vite 8](https://vite.dev/) | Dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling, via `@tailwindcss/vite` |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) | Fast JS/JSX linting |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (Node 20+ recommended for Vite 8)
- npm (or any compatible package manager)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the project with oxlint |

## Usage

1. Type a task in the **"What needs to be done?"** field and press **Add**.
2. Click the checkbox to mark a task done; click it again to undo.
3. Double-click a task's text (or click the ✎ icon) to edit it — `Enter` to save, `Esc` to cancel.
4. Use the **all / active / completed** filters to focus on a subset of tasks.
5. Click **✕** to delete a task, or **Clear done** to remove everything completed.

Your tasks are stored under the `todos` key in `localStorage`.

## Project Structure

```
Todo/
├── public/
│   ├── favicon.svg        # App favicon
│   └── icons.svg          # Icon sprite
├── src/
│   ├── App.jsx            # Main todo app: state, filtering, inline editing, UI
│   ├── index.css          # Tailwind import + custom animations (gradient, blobs, pop-in)
│   └── main.jsx           # React entry point
├── index.html             # HTML shell
├── vite.config.js         # Vite + React + Tailwind plugins
├── .oxlintrc.json         # Linter configuration
└── package.json           # Dependencies and scripts
```

## Contributing

Contributions, ideas and bug reports are welcome!

1. Fork the repo and create a branch: `git checkout -b feature/my-change`
2. Make your changes and run `npm run lint` and `npm run build`
3. Open a pull request describing what you changed and why

If you find a bug or have a feature request, please open an issue.

## License

No license file has been added to this repository yet. If you plan to reuse this
project, please check with the repository owner first.
