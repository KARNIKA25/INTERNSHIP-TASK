import { useEffect, useState } from 'react'
import { Check, Circle, ListTodo, RotateCw } from 'lucide-react'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTasks() {
      try {
        setIsLoading(true)
        setError('')
        const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Tasks could not be loaded (HTTP ${response.status}).`)
        }
        const data = await response.json()
        setTasks(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Tasks could not be loaded. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchTasks()
    return () => controller.abort()
  }, [retryCount])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <section className="tasks-page">
      <div className="tasks-heading">
        <div>
          <span className="eyebrow muted-eyebrow">YOUR WORKSPACE</span>
          <h1>Tasks <span className="task-count">{tasks.length || '—'}</span></h1>
          <p>A clear view of what's done and what's still ahead.</p>
        </div>
        <div className="tasks-symbol"><ListTodo size={24} /></div>
      </div>

      <div className="task-summary">
        <div className="summary-item"><span className="summary-icon total-icon"><ListTodo size={17} /></span><span><strong>{isLoading ? '—' : tasks.length}</strong><small>Total tasks</small></span></div>
        <span className="summary-separator" />
        <div className="summary-item"><span className="summary-icon complete-icon"><Check size={17} /></span><span><strong>{isLoading ? '—' : completedCount}</strong><small>Completed</small></span></div>
        <span className="summary-separator" />
        <div className="summary-item"><span className="summary-icon pending-icon"><Circle size={16} /></span><span><strong>{isLoading ? '—' : pendingCount}</strong><small>Pending</small></span></div>
      </div>

      <div className="table-card">
        <div className="table-card-heading">
          <div><h2>All tasks</h2><p>Your task list from JSONPlaceholder</p></div>
          <span className="live-tag"><span /> LIVE DATA</span>
        </div>
        {isLoading ? (
          <div className="table-message" role="status"><span className="loading-spinner" /> Loading your tasks...</div>
        ) : error ? (
          <div className="table-message error-message" role="alert">
            <span>{error}</span>
            <button type="button" className="retry-button" onClick={() => setRetryCount((count) => count + 1)}><RotateCw size={14} /> Try again</button>
          </div>
        ) : tasks.length === 0 ? (
          <div className="table-message">No tasks found.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead><tr><th className="id-column">ID</th><th>TASK TITLE</th><th className="status-column">STATUS</th></tr></thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="task-id">#{String(task.id).padStart(3, '0')}</td>
                    <td className="task-title">{task.title}</td>
                    <td><span className={`status-pill ${task.completed ? 'status-completed' : 'status-pending'}`}>
                      {task.completed ? <Check size={13} /> : <Circle size={12} />}
                      {task.completed ? 'Completed' : 'Pending'}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!isLoading && !error && tasks.length > 0 && (
          <div className="table-footer">Showing <strong>{tasks.length}</strong> tasks <span>·</span> Synced from JSONPlaceholder</div>
        )}
      </div>
      <footer className="page-footer"><span>Made for steady progress.</span><span>Take a breath. You've got this.</span></footer>
    </section>
  )
}

export default Tasks
