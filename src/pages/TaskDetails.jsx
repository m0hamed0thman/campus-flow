import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, SearchX, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { STATUSES } from '../utils/constants'
import { dueLabel, formatDate, formatDateTime } from '../utils/dates'
import { isOverdue } from '../utils/stats'
import EmptyState from '../components/EmptyState'
import { PriorityBadge, StatusPill } from '../components/Badges'

export default function TaskDetails() {
  const { id } = useParams()
  const { courses, tasks, changeTaskStatus } = useData()
  const { openTaskForm, askDeleteTask } = useModals()
  const navigate = useNavigate()

  const task = tasks.find((item) => String(item.id) === id)

  if (!task) {
    return (
      <EmptyState icon={SearchX} title="Task not found" message="This task does not exist or was deleted.">
        <Link to="/tasks" className="btn btn-primary">
          Back to tasks
        </Link>
      </EmptyState>
    )
  }

  const course = courses.find((item) => item.id === task.courseId)
  const overdue = isOverdue(task)

  return (
    <>
      <Link to="/tasks" className="back-link">
        <ArrowLeft size={16} />
        All tasks
      </Link>

      <div className="detail-grid">
        <section className="panel detail-main">
          <div className="detail-badges">
            <StatusPill status={task.status} />
            <PriorityBadge priority={task.priority} />
            {overdue && <span className="overdue-tag">Overdue</span>}
          </div>
          <h1>{task.title}</h1>
          <p className="detail-desc">{task.description || 'No description added for this task.'}</p>

          <dl className="meta-grid">
            <div>
              <dt>Course</dt>
              <dd>
                {course ? (
                  <Link to={`/courses/${course.id}`} className="course-link" style={{ '--course': course.color }}>
                    <i />
                    {course.name}
                  </Link>
                ) : (
                  'Unknown course'
                )}
              </dd>
            </div>
            <div>
              <dt>Due date</dt>
              <dd>
                {formatDate(task.dueDate)}
                <small className={overdue ? 'due-overdue' : ''}>{dueLabel(task)}</small>
              </dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDateTime(task.createdAt)}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{formatDateTime(task.updatedAt)}</dd>
            </div>
            {task.completedAt && (
              <div>
                <dt>Completed</dt>
                <dd>{formatDateTime(task.completedAt)}</dd>
              </div>
            )}
          </dl>
        </section>

        <aside className="panel detail-side">
          <h2>Update status</h2>
          <div className="status-stack">
            {STATUSES.map((status) => (
              <button
                key={status.value}
                className={task.status === status.value ? `status-option status-${status.value} active` : `status-option status-${status.value}`}
                aria-pressed={task.status === status.value}
                onClick={() => task.status !== status.value && changeTaskStatus(task, status.value)}
              >
                <i />
                {status.label}
              </button>
            ))}
          </div>

          <div className="side-actions">
            <button className="btn btn-ghost" onClick={() => openTaskForm({ task })}>
              <Pencil size={16} />
              Edit task
            </button>
            <button className="btn btn-ghost btn-danger-text" onClick={() => askDeleteTask(task, () => navigate('/tasks'))}>
              <Trash2 size={16} />
              Delete task
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}
