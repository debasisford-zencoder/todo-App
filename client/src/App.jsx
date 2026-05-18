import { useState, useEffect } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskCard from './components/TaskCard'

const COLUMNS = [
  { key: 'not_started', label: 'Not Started' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'done', label: 'Done' }
]

export default function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all tasks on mount
  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/tasks')
      if (!res.ok) throw new Error('Failed to fetch tasks')
      const data = await res.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function addTask(title) {
    try {
      setError(null)
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      })
      if (!res.ok) throw new Error('Failed to add task')
      const newTask = await res.json()
      setTasks(prev => [...prev, newTask])
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteTask(id) {
    try {
      setError(null)
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete task')
      setTasks(prev => prev.filter(t => t.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function updateStatus(id, status) {
    try {
      setError(null)
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      if (!res.ok) throw new Error('Failed to update task')
      const updated = await res.json()
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>My Tasks</h1>
          <p>Organize your work with a simple Kanban board</p>
        </div>
      </header>

      <div className="form-wrapper">
        <TaskForm onAdd={addTask} />
      </div>

      {error && (
        <div className="status-message error">{error}</div>
      )}

      {loading ? (
        <div className="status-message loading">Loading tasks…</div>
      ) : (
        <main className="board">
          {COLUMNS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.key)
            return (
              <div key={col.key} className={`column column--${col.key}`}>
                <div className="column-header">
                  <span className="column-title">{col.label}</span>
                  <span className="count-badge">{colTasks.length}</span>
                </div>
                <div className="column-body">
                  {colTasks.length === 0 ? (
                    <p className="column-empty">No tasks here</p>
                  ) : (
                    colTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onDelete={deleteTask}
                        onStatusChange={updateStatus}
                      />
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </main>
      )}
    </div>
  )
}
