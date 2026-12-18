export const STATUSES = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
]

export const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export const PRIORITY_RANK = { low: 1, medium: 2, high: 3 }

export const SORT_OPTIONS = [
  { value: 'due-asc', label: 'Due date: soonest first' },
  { value: 'due-desc', label: 'Due date: latest first' },
  { value: 'priority-desc', label: 'Priority: high to low' },
  { value: 'priority-asc', label: 'Priority: low to high' },
]

export const COURSE_COLORS = ['#4650D8', '#12877F', '#D2573B', '#B7791F', '#8A4FA0', '#3C8D5A', '#C2416B', '#2F7EB5']

export const ACADEMIC_LEVELS = ['First year', 'Second year', 'Third year', 'Fourth year', 'Fifth year', 'Postgraduate']

// 0 = Sunday, 1 = Monday ... used by the calendar grid
export const WEEK_STARTS_ON = 1

export function getLabel(options, value) {
  return options.find((option) => option.value === value)?.label ?? value
}
