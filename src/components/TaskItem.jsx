import { Link } from 'react-router-dom'
import { Check, Clock, Pencil, Trash2 } from 'lucide-react'
import { STATUSES } from '../utils/constants'
import { dueLabel } from '../utils/dates'
import { isOverdue } from '../utils/stats'
import { PriorityBadge } from './Badges'

export default function TaskItem({ task, course, showCourse = true, onEdit, onDelete, onStatusChange }) {
  const done = task.status === 'completed'
  const overdue = isOverdue(task)
  const className = ['task-item', done && 'is-done', overdue && 'is-overdue'].filter(Boolean).join(' ')

  return (
    <article className={className} style={{ '--course': course?.color }}>
      <button
        className="check"
        aria-label={done ? 'Mark as to do' : 'Mark as completed'}
        onClick={() => onStatusChange(task, done ? 'todo' : 'completed')}
      >
        {done && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="task-main">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <div className="task-meta">
          {showCourse && course && <span className="course-chip">{course.code}</span>}
          <span className={overdue ? 'due due-overdue' : 'due'}>
            <Clock size={13} />
            {dueLabel(task)}
          </span>
        </div>
      </div>

      <PriorityBadge priority={task.priority} />

      <select
        className={`status-select status-${task.status}`}
        value={task.status}
        aria-label={`Status of ${task.title}`}
        onChange={(event) => onStatusChange(task, event.target.value)}
      >
        {STATUSES.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>

      <div className="row-actions">
        <button className="icon-btn" aria-label={`Edit ${task.title}`} title="Edit" onClick={() => onEdit(task)}>
          <Pencil size={16} />
        </button>
        <button className="icon-btn icon-btn-danger" aria-label={`Delete ${task.title}`} title="Delete" onClick={() => onDelete(task)}>
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  )
}
