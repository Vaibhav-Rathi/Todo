import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'todos'
const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  completed: (t) => t.done,
}

/* A rainbow of accents. Every todo gets one, picked deterministically from its id
   so colors stay stable when items are added, removed or re-filtered. */
const ACCENTS = [
  { stripe: 'from-rose-400 to-pink-500', check: 'accent-rose-500', glow: 'shadow-rose-400/40' },
  { stripe: 'from-orange-400 to-amber-500', check: 'accent-orange-500', glow: 'shadow-orange-400/40' },
  { stripe: 'from-amber-400 to-yellow-400', check: 'accent-amber-500', glow: 'shadow-amber-400/40' },
  { stripe: 'from-lime-400 to-emerald-500', check: 'accent-lime-500', glow: 'shadow-lime-400/40' },
  { stripe: 'from-teal-400 to-cyan-500', check: 'accent-teal-500', glow: 'shadow-teal-400/40' },
  { stripe: 'from-sky-400 to-blue-500', check: 'accent-sky-500', glow: 'shadow-sky-400/40' },
  { stripe: 'from-indigo-400 to-violet-500', check: 'accent-indigo-500', glow: 'shadow-indigo-400/40' },
  { stripe: 'from-fuchsia-400 to-purple-500', check: 'accent-fuchsia-500', glow: 'shadow-fuchsia-400/40' },
]

const FILTER_STYLES = {
  all: {
    active: 'bg-linear-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-500/30',
    dot: 'bg-violet-500',
  },
  active: {
    active: 'bg-linear-to-r from-amber-400 to-orange-500 text-white shadow-md shadow-orange-500/30',
    dot: 'bg-amber-400',
  },
  completed: {
    active: 'bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-md shadow-emerald-500/30',
    dot: 'bg-emerald-400',
  },
}

const EMPTY_STATES = {
  all: { emoji: '🌈', title: 'Nothing here yet.', hint: 'Add your first colorful task above.' },
  active: { emoji: '🎉', title: 'All done!', hint: 'Nothing left to do — enjoy the colors.' },
  completed: { emoji: '🌱', title: 'No completed todos yet.', hint: 'Check something off to see it here.' },
}

function accentFor(id) {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0
  }
  return ACCENTS[Math.abs(hash) % ACCENTS.length]
}

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState('')

  /* Set when an edit is abandoned (Escape), so the input's blur handler
     doesn't save the value it was told to throw away. */
  const discarded = useRef(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    setTodos([...todos, { id: crypto.randomUUID(), title, done: false }])
    setText('')
  }

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = (id) => {
    if (editingId === id) closeEditor()
    setTodos(todos.filter((t) => t.id !== id))
  }
  const clearCompleted = () => {
    if (todos.some((t) => t.id === editingId)) closeEditor()
    setTodos(todos.filter((t) => !t.done))
  }

  /* ---------- Inline editing ---------- */

  function startEdit(todo) {
    discarded.current = false
    setEditingId(todo.id)
    setDraft(todo.title)
  }

  function closeEditor() {
    setEditingId(null)
    setDraft('')
  }

  function cancelEdit() {
    discarded.current = true
    closeEditor()
  }

  function saveEdit(id) {
    if (discarded.current) return
    const title = draft.trim()
    // Empty titles are not allowed — keep the previous one instead.
    if (title) {
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)))
    }
    closeEditor()
  }

  function handleEditKeyDown(e, id) {
    if (e.key === 'Enter') {
      e.preventDefault()
      saveEdit(id)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      cancelEdit()
    }
  }

  const visible = todos.filter(FILTERS[filter])
  const remaining = todos.filter((t) => !t.done).length
  const completed = todos.length - remaining
  const progress = todos.length ? Math.round((completed / todos.length) * 100) : 0
  const empty = EMPTY_STATES[filter]

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-fuchsia-100 via-sky-100 to-amber-100 px-4 py-16 animate-gradient-pan">
      {/* Floating candy-colored blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-blob-float absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-400/40 blur-3xl" />
        <div className="animate-blob-float absolute top-1/3 -right-28 h-80 w-80 rounded-full bg-sky-400/40 blur-3xl [animation-delay:-6s]" />
        <div className="animate-blob-float absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-amber-300/50 blur-3xl [animation-delay:-12s]" />
        <div className="animate-blob-float absolute top-10 left-1/2 h-56 w-56 rounded-full bg-emerald-300/40 blur-3xl [animation-delay:-9s]" />
      </div>

      <div className="relative mx-auto max-w-md">
        <header className="mb-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1 text-xs font-semibold tracking-wide text-violet-600 uppercase shadow-sm shadow-violet-500/10 backdrop-blur">
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Colorful tasks
          </span>
          <h1 className="mt-3 bg-linear-to-r from-fuchsia-600 via-violet-600 to-sky-500 bg-clip-text text-5xl font-extrabold text-transparent animate-gradient-pan">
            Todo
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">
            Stay bright, stay productive ✨
          </p>
        </header>

        <form onSubmit={addTodo} className="mb-4 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 text-slate-700 shadow-lg shadow-violet-500/10 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-300/50"
          />
          <button
            type="submit"
            className="rounded-2xl bg-linear-to-r from-fuchsia-500 via-violet-500 to-indigo-500 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:shadow-xl hover:shadow-fuchsia-500/40 hover:brightness-110 hover:saturate-150 focus:ring-4 focus:ring-fuchsia-300/60 focus:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            disabled={!text.trim()}
          >
            Add
          </button>
        </form>

        <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-2xl shadow-violet-500/20 backdrop-blur-xl">
          {visible.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-fuchsia-400 via-violet-400 to-sky-400 text-3xl shadow-lg shadow-violet-400/50">
                {empty.emoji}
              </div>
              <p className="bg-linear-to-r from-fuchsia-600 to-sky-500 bg-clip-text font-semibold text-transparent">
                {empty.title}
              </p>
              <p className="mt-1 text-sm text-slate-400">{empty.hint}</p>
            </div>
          ) : (
            <ul className="divide-y divide-violet-100/80">
              {visible.map((t) => {
                const accent = accentFor(t.id)
                const editing = editingId === t.id
                return (
                  <li
                    key={t.id}
                    className="animate-pop-in group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/70"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-7 w-1.5 shrink-0 rounded-full bg-linear-to-b ${accent.stripe} ${
                        t.done ? 'opacity-40' : `shadow-sm ${accent.glow}`
                      }`}
                    />
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => toggle(t.id)}
                      aria-label={`Mark "${t.title}" as ${t.done ? 'not done' : 'done'}`}
                      className={`h-5 w-5 shrink-0 cursor-pointer rounded transition ${accent.check}`}
                    />
                    {editing ? (
                      <input
                        autoFocus
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onFocus={(e) => e.target.select()}
                        onBlur={() => saveEdit(t.id)}
                        onKeyDown={(e) => handleEditKeyDown(e, t.id)}
                        aria-label={`Edit "${t.title}"`}
                        placeholder="Task name"
                        className="min-w-0 flex-1 rounded-xl border border-violet-300 bg-white px-2.5 py-1.5 text-slate-700 shadow-sm shadow-violet-500/10 outline-none ring-4 ring-violet-300/40 transition"
                      />
                    ) : (
                      <span
                        onDoubleClick={() => startEdit(t)}
                        title="Double-click to edit"
                        className={`flex-1 break-words transition ${
                          t.done ? 'text-slate-400 line-through' : 'text-slate-700'
                        }`}
                      >
                        {t.title}
                      </span>
                    )}
                    {!editing && (
                      <button
                        onClick={() => startEdit(t)}
                        aria-label={`Edit "${t.title}"`}
                        className="rounded-full px-1.5 text-slate-300 opacity-0 transition hover:bg-violet-50 hover:text-violet-500 group-hover:opacity-100 focus:opacity-100"
                      >
                        ✎
                      </button>
                    )}
                    <button
                      onClick={() => remove(t.id)}
                      aria-label={`Delete "${t.title}"`}
                      className="rounded-full px-1.5 text-slate-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100 focus:opacity-100"
                    >
                      ✕
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {todos.length > 0 && (
            <div className="border-t border-violet-100/80 bg-linear-to-r from-violet-50/60 via-white/40 to-sky-50/60 px-4 py-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-violet-600">{completed} done</span>
                <span className="text-sky-600">{remaining} left</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-violet-100">
                <div
                  className="h-full rounded-full bg-linear-to-r from-fuchsia-500 via-amber-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex gap-1">
                  {Object.keys(FILTERS).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize transition ${
                        filter === f
                          ? FILTER_STYLES[f].active
                          : 'text-slate-500 hover:bg-white hover:text-slate-700'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          filter === f ? 'bg-white' : FILTER_STYLES[f].dot
                        }`}
                      />
                      {f}
                    </button>
                  ))}
                </div>
                <button
                  onClick={clearCompleted}
                  className="rounded-full px-2 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  Clear done
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs font-medium text-slate-400">
          Made with <span className="text-rose-400">♥</span> and a lot of{' '}
          <span className="bg-linear-to-r from-rose-500 via-amber-400 to-violet-500 bg-clip-text font-bold text-transparent">
            color
          </span>
        </p>
      </div>
    </main>
  )
}
