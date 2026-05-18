import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// In-memory task storage
let tasks = [
  {
    id: crypto.randomUUID(),
    title: 'Set up project structure',
    status: 'done',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: crypto.randomUUID(),
    title: 'Build REST API endpoints',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: crypto.randomUUID(),
    title: 'Design the frontend UI',
    status: 'not_started',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
]

// GET /api/tasks — return all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks)
})

// POST /api/tasks — create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' })
  }
  const task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    status: 'not_started',
    createdAt: new Date().toISOString()
  }
  tasks.push(task)
  res.status(201).json(task)
})

// PATCH /api/tasks/:id — update task status
app.patch('/api/tasks/:id', (req, res) => {
  const { id } = req.params
  const { status } = req.body
  const validStatuses = ['not_started', 'in_progress', 'done']

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' })
  }

  const task = tasks.find(t => t.id === id)
  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  task.status = status
  res.json(task)
})

// DELETE /api/tasks/:id — delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params
  const index = tasks.findIndex(t => t.id === id)

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks.splice(index, 1)
  res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
