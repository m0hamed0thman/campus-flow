import api from './api'

export const getTasks = () => api.get('/tasks').then((res) => res.data)

export function createTask(task) {
  const now = new Date().toISOString()
  const newTask = {
    ...task,
    createdAt: now,
    updatedAt: now,
    completedAt: task.status === 'completed' ? now : null,
  }
  return api.post('/tasks', newTask).then((res) => res.data)
}

// PUT replaces the whole task, so the caller passes the full object
export function updateTask(id, task) {
  const now = new Date().toISOString()
  const completedAt = task.status === 'completed' ? task.completedAt || now : null
  return api.put(`/tasks/${id}`, { ...task, updatedAt: now, completedAt }).then((res) => res.data)
}

// PATCH changes only the fields we send
export function updateTaskStatus(id, status) {
  const now = new Date().toISOString()
  const completedAt = status === 'completed' ? now : null
  return api.patch(`/tasks/${id}`, { status, updatedAt: now, completedAt }).then((res) => res.data)
}

export const deleteTask = (id) => api.delete(`/tasks/${id}`)
