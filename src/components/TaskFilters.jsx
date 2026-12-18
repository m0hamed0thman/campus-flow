import { RotateCcw } from 'lucide-react'
import { PRIORITIES, SORT_OPTIONS, STATUSES } from '../utils/constants'
import { isOverdue } from '../utils/stats'
import SearchBar from './SearchBar'

const STATUS_TABS = [{ value: 'all', label: 'All' }, ...STATUSES, { value: 'overdue', label: 'Overdue' }]

function countFor(tasks, value) {
  if (value === 'all') return tasks.length
  if (value === 'overdue') return tasks.filter(isOverdue).length
  return tasks.filter((task) => task.status === value).length
}

export default function TaskFilters({ filters, onChange, onClear, courses, tasks }) {
  const isFiltered =
    filters.search !== '' || filters.status !== 'all' || filters.priority !== 'all' || filters.courseId !== 'all'

  return (
    <section className="filters" aria-label="Task filters">
      <div className="filters-top">
        <SearchBar value={filters.search} onChange={(value) => onChange('search', value)} placeholder="Search tasks by title" />
        <select className="input input-compact" aria-label="Sort tasks" value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-bottom">
        <div className="segmented">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              className={filters.status === tab.value ? 'segment active' : 'segment'}
              onClick={() => onChange('status', tab.value)}
            >
              {tab.label}
              <span className="segment-count">{countFor(tasks, tab.value)}</span>
            </button>
          ))}
        </div>

        <div className="filters-selects">
          <select className="input input-compact" aria-label="Filter by priority" value={filters.priority} onChange={(event) => onChange('priority', event.target.value)}>
            <option value="all">All priorities</option>
            {PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label} priority
              </option>
            ))}
          </select>

          <select className="input input-compact" aria-label="Filter by course" value={filters.courseId} onChange={(event) => onChange('courseId', event.target.value)}>
            <option value="all">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={String(course.id)}>
                {course.code}
              </option>
            ))}
          </select>

          {isFiltered && (
            <button className="btn btn-ghost btn-sm" onClick={onClear}>
              <RotateCcw size={14} />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
