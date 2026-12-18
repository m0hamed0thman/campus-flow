import { Link } from 'react-router-dom'
import { ArrowRight, Pencil, Trash2, UserRound } from 'lucide-react'
import ProgressBar from './ProgressBar'

function getMonogram(name) {
  return name
    .split(' ')
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
}

export default function CourseCard({ course, progress, view, onEdit, onDelete }) {
  return (
    <article className={`course-card course-card-${view}`} style={{ '--course': course.color }}>
      <span className="course-monogram" aria-hidden="true">
        {getMonogram(course.name)}
      </span>

      <div className="course-top">
        <span className="course-code">{course.code}</span>
        <div className="row-actions">
          <button className="icon-btn" aria-label={`Edit ${course.name}`} title="Edit" onClick={() => onEdit(course)}>
            <Pencil size={16} />
          </button>
          <button className="icon-btn icon-btn-danger" aria-label={`Delete ${course.name}`} title="Delete" onClick={() => onDelete(course)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="course-body">
        <Link to={`/courses/${course.id}`} className="course-name">
          {course.name}
        </Link>
        <p className="course-instructor">
          <UserRound size={14} />
          {course.instructor}
        </p>
        <p className="course-desc">{course.description}</p>
      </div>

      <div className="course-foot">
        <div className="course-progress">
          <ProgressBar value={progress.percent} color={course.color} />
          <span>{progress.percent}%</span>
        </div>
        <div className="course-links">
          <span>
            {progress.completed} of {progress.total} tasks done
          </span>
          <Link to={`/courses/${course.id}`} className="text-link">
            View course
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}
