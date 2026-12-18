// All due dates are stored as plain "YYYY-MM-DD" strings (local calendar days).

export function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function todayKey() {
  return toDateKey(new Date())
}

export function parseDateKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function daysBetween(fromKey, toKey) {
  return Math.round((parseDateKey(toKey) - parseDateKey(fromKey)) / 86400000)
}

export function formatDate(key) {
  return parseDateKey(key).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatLongDate(key) {
  return parseDateKey(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function dueLabel(task) {
  if (task.status === 'completed') {
    const doneOn = task.completedAt ? toDateKey(new Date(task.completedAt)) : task.dueDate
    return `Done ${formatDate(doneOn).slice(0, -5)}`
  }
  const diff = daysBetween(todayKey(), task.dueDate)
  if (diff === 0) return 'Due today'
  if (diff === 1) return 'Due tomorrow'
  if (diff > 1) return `Due in ${diff} days`
  if (diff === -1) return 'Overdue by 1 day'
  return `Overdue by ${Math.abs(diff)} days`
}

export function timeAgo(isoString) {
  const minutes = Math.floor((Date.now() - new Date(isoString)) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatDate(toDateKey(new Date(isoString)))
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}
