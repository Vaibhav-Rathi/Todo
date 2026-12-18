import { useEffect, useState } from 'react'

const STORAGE_KEY = 'todos'
const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  completed: (t) => t.done,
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
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id))
  const clearCompleted = () => setTodos(todos.filter((t) => !t.done))

  const visible = todos.filter(FILTERS[filter])
  const remaining = todos.filter((t) => !t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-center text-4xl font-bold text-slate-800">Todo</h1>

        <form onSubmit={addTodo} className="mb-4 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            disabled={!text.trim()}
          >
            Add
          </button>
        </form>

        <div className="overflow-hidden rounded-lg bg-white shadow">
          {visible.length === 0 ? (
            <p className="p-6 text-center text-slate-400">Nothing here yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visible.map((t) => (
                <li key={t.id} className="group flex items-center gap-3 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle(t.id)}
                    className="h-5 w-5 accent-indigo-600"
                  />
                  <span
                    className={`flex-1 ${t.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}
                  >
                    {t.title}
                  </span>
                  <button
                    onClick={() => remove(t.id)}
                    aria-label="Delete"
                    className="text-slate-400 opacity-0 hover:text-red-500 group-hover:opacity-100 focus:opacity-100"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}

          {todos.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2 text-sm text-slate-500">
              <span>{remaining} left</span>
              <div className="flex gap-1">
                {Object.keys(FILTERS).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded px-2 py-1 capitalize ${
                      filter === f ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-slate-100'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button onClick={clearCompleted} className="hover:text-red-500">
                Clear done
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
