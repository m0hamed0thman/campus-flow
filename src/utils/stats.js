import { toDateKey, todayKey } from './dates'

export function isOverdue(task) {
  return task.status !== 'completed' && task.dueDate < todayKey()
}

export function getTaskStats(tasks) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.status === 'completed').length
  const inProgress = tasks.filter((task) => task.status === 'in-progress').length
  const todo = tasks.filter((task) => task.status === 'todo').length
  const overdue = tasks.filter(isOverdue).length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
  return { total, completed, inProgress, todo, overdue, percent }
}

export function getCourseProgress(courseId, tasks) {
  const courseTasks = tasks.filter((task) => task.courseId === courseId)
  const completed = courseTasks.filter((task) => task.status === 'completed').length
  const total = courseTasks.length
  return {
    total,
    completed,
    pending: total - completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

// Completed tasks per day for the last seven days (oldest first, today last)
export function getLastSevenDays(tasks) {
  const days = []
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date()
    date.setDate(date.getDate() - offset)
    const key = toDateKey(date)
    const count = tasks.filter((task) => task.completedAt && toDateKey(new Date(task.completedAt)) === key).length
    days.push({ key, count, isToday: offset === 0, label: date.toLocaleDateString('en-US', { weekday: 'short' }) })
  }
  return days
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}
