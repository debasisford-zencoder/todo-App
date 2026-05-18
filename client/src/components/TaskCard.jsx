const STATUS_OPTIONS = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' }
]

function formatDate(isoString) {
  const date = new Date(isoString)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export default function TaskCard({ task, onDelete, onStatusChange }) {
  function handleStatusChange(e) {
    onStatusChange(task.id, e.target.value)
  }

  function handleDelete() {
    onDelete(task.id)
  }

  return (
    <div className={`task-card task-card--${task.status}`}>
      <div className="card-top">
        <span className="card-title">{task.title}</span>
        <button
          className="delete-btn"
          onClick={handleDelete}
          aria-label="Delete task"
          title="Delete task"
        >
          ✕
        </button>
      </div>
      <div className="card-bottom">
        <select
          className="status-select"
          value={task.status}
          onChange={handleStatusChange}
          aria-label="Task status"
        >
          {STATUS_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="card-date">{formatDate(task.createdAt)}</span>
      </div>
    </div>
  )
}
