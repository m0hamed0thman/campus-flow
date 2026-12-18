import { Link } from 'react-router-dom'
import { parseDateKey } from '../utils/dates'
import { dueLabel } from '../utils/dates'
import { isOverdue } from '../utils/stats'
import { PriorityBadge } from './Badges'

export default function DeadlineItem({ task, course }) {
  const date = parseDateKey(task.dueDate)
  const overdue = isOverdue(task)

  return (
    <Link to={`/tasks/${task.id}`} className="deadline" style={{ '--course': course?.color }}>
      <span className={overdue ? 'deadline-date is-overdue' : 'deadline-date'}>
        <strong>{date.getDate()}</strong>
        {date.toLocaleDateString('en-GB', { month: 'short' })}
      </span>
      <span className="deadline-main">
        <span className="deadline-title">{task.title}</span>
        <span className="deadline-meta">
          {course && <span className="course-chip">{course.code}</span>}
          <span className={overdue ? 'due due-overdue' : 'due'}>{dueLabel(task)}</span>
        </span>
      </span>
      <PriorityBadge priority={task.priority} />
    </Link>
  )
}
