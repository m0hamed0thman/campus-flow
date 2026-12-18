import { useMemo } from 'react'
import { PRIORITY_RANK } from '../utils/constants'
import { isOverdue } from '../utils/stats'

export const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  priority: 'all',
  courseId: 'all',
  sort: 'due-asc',
}

function matchesStatus(task, status) {
  if (status === 'all') return true
  if (status === 'overdue') return isOverdue(task)
  return task.status === status
}

// Open tasks always come before completed ones, then the chosen sort applies inside each group.
function sortTasks(tasks, sort) {
  const sorted = [...tasks]
  const byDate = (a, b) => a.dueDate.localeCompare(b.dueDate)
  const doneLast = (a, b) => Number(a.status === 'completed') - Number(b.status === 'completed')

  if (sort === 'due-desc') sorted.sort((a, b) => doneLast(a, b) || byDate(b, a))
  else if (sort === 'priority-desc') sorted.sort((a, b) => doneLast(a, b) || PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority] || byDate(a, b))
  else if (sort === 'priority-asc') sorted.sort((a, b) => doneLast(a, b) || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || byDate(a, b))
  else sorted.sort((a, b) => doneLast(a, b) || byDate(a, b))

  return sorted
}

// Applies every filter at once, then sorts the result.
export default function useTaskFilters(tasks, filters) {
  return useMemo(() => {
    const search = filters.search.trim().toLowerCase()
    const filtered = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search) &&
        matchesStatus(task, filters.status) &&
        (filters.priority === 'all' || task.priority === filters.priority) &&
        (filters.courseId === 'all' || String(task.courseId) === filters.courseId),
    )
    return sortTasks(filtered, filters.sort)
  }, [tasks, filters])
}
