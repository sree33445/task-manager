import React, { useEffect, useState } from 'react'
import '../css/Home.css'

const API_URL = 'http://localhost:3001'

const Home = () => {
  const [showTaskBox, setShowTaskBox] = useState(false)
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [tasks, setTasks] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(false)

  /* ---------- FETCH TASKS ---------- */
  const fetchTasks = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/tasks`)
      const data = await res.json()
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Fetch error:', err)
      setTasks([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  /* ---------- CREATE TASK ---------- */
  const handleCreateTask = async () => {
    if (taskTitle.trim().length < 3) {
      alert('Title must be at least 3 characters')
      return
    }

    try {
      await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: taskTitle,
          description: taskDescription
        })
      })

      setTaskTitle('')
      setTaskDescription('')
      setShowTaskBox(false)
      fetchTasks()
    } catch (err) {
      console.error('Create error:', err)
    }
  }

  /* ---------- UPDATE STATUS ---------- */
  const updateTaskStatus = async (id, newStatus) => {
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      fetchTasks()
    } catch (err) {
      console.error('Update error:', err)
    }
  }

  /* ---------- DELETE TASK ---------- */
  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE'
      })
      fetchTasks()
    } catch (err) {
      console.error('Delete error:', err)
    }
  }

  /* ---------- METRICS ---------- */
  const totalTasks = tasks.length
  const todoCount = tasks.filter(t => t.status === 'todo').length
  const inProgressCount = tasks.filter(t => t.status === 'in_progress').length
  const doneCount = tasks.filter(t => t.status === 'done').length

  /* ---------- FILTER ---------- */
  const filteredTasks =
    filterStatus === 'all'
      ? tasks
      : tasks.filter(task => task.status === filterStatus)

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <button className="create-btn" onClick={() => setShowTaskBox(true)}>
        Create Task
      </button>

      {/* ---------- METRICS ---------- */}
      <div className="metrics-box">
        <h3>Metrics</h3>
        <p>Total: {totalTasks}</p>
        <p>Todo: {todoCount}</p>
        <p>In Progress: {inProgressCount}</p>
        <p>Done: {doneCount}</p>
      </div>

      {/* ---------- CREATE MODAL ---------- */}
      {showTaskBox && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Create Task</h2>

            <input
              className="input-field"
              placeholder="Task title"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
            />

            <textarea
              className="textarea-field"
              placeholder="Task description"
              value={taskDescription}
              onChange={e => setTaskDescription(e.target.value)}
            />

            <div className="button-group">
              <button className="add-btn" onClick={handleCreateTask}>
                Add
              </button>
              <button
                className="cancel-btn"
                onClick={() => setShowTaskBox(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- FILTERS ---------- */}
      <div className="filter-container">
        {['all', 'todo', 'in_progress', 'done'].map(status => (
          <button
            key={status}
            className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
            onClick={() => setFilterStatus(status)}
          >
            {status === 'all' ? 'All' : status.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* ---------- TASK LIST ---------- */}
      <div className="task-list">
        {loading ? (
          <p>Loading...</p>
        ) : filteredTasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`task-item ${task.status}`}>
              <div className="task-content">
                <div>
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                  <span className="status-badge">
                    {task.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="task-actions">
                  {task.status === 'todo' && (
                    <>
                      <button onClick={() => updateTaskStatus(task.id, 'in_progress')}>
                        Start
                      </button>
                      <button onClick={() => updateTaskStatus(task.id, 'done')}>
                        Complete
                      </button>
                    </>
                  )}

                  {task.status === 'in_progress' && (
                    <button onClick={() => updateTaskStatus(task.id, 'done')}>
                      Complete
                    </button>
                  )}

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Home
