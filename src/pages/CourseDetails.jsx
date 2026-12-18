import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CircleCheck, Hourglass, ListChecks, Pencil, Plus, SearchX, Trash2, UserRound } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { getCourseProgress } from '../utils/stats'
import EmptyState from '../components/EmptyState'
import ProgressRing from '../components/ProgressRing'
import StatCard from '../components/StatCard'
import TaskItem from '../components/TaskItem'

export default function CourseDetails() {
  const { id } = useParams()
  const { courses, tasks, changeTaskStatus } = useData()
  const { openTaskForm, openCourseForm, askDeleteTask, askDeleteCourse } = useModals()
  const navigate = useNavigate()

  const course = courses.find((item) => String(item.id) === id)

  if (!course) {
    return (
      <EmptyState icon={SearchX} title="Course not found" message="This course does not exist or was deleted.">
        <Link to="/courses" className="btn btn-primary">
          Back to courses
        </Link>
      </EmptyState>
    )
  }

  const progress = getCourseProgress(course.id, tasks)
  const courseTasks = tasks
    .filter((task) => task.courseId === course.id)
    .sort((a, b) => Number(a.status === 'completed') - Number(b.status === 'completed') || a.dueDate.localeCompare(b.dueDate))

  return (
    <>
      <Link to="/courses" className="back-link">
        <ArrowLeft size={16} />
        All courses
      </Link>

      <section className="course-hero" style={{ '--course': course.color }}>
        <div className="course-hero-info">
          <span className="course-code">{course.code}</span>
          <h1>{course.name}</h1>
          <p className="course-instructor">
            <UserRound size={15} />
            {course.instructor}
          </p>
          <p className="course-hero-desc">{course.description || 'No description added yet.'}</p>
          <div className="page-actions">
            <button className="btn btn-ghost" onClick={() => openCourseForm({ course })}>
              <Pencil size={16} />
              Edit course
            </button>
            <button className="btn btn-ghost btn-danger-text" onClick={() => askDeleteCourse(course, () => navigate('/courses'))}>
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>

        <ProgressRing value={progress.percent} size={150} stroke={13}>
          <strong>{progress.percent}%</strong>
          <span>complete</span>
        </ProgressRing>
      </section>

      <section className="stat-strip stat-strip-3">
        <StatCard icon={ListChecks} label="Total tasks" value={progress.total} tone="slate" />
        <StatCard icon={CircleCheck} label="Completed" value={progress.completed} tone="green" />
        <StatCard icon={Hourglass} label="Pending" value={progress.pending} tone="amber" />
      </section>

      <section className="panel">
        <header className="panel-head">
          <h2>Tasks in this course</h2>
          <button className="btn btn-primary btn-sm" onClick={() => openTaskForm({ defaultCourseId: course.id })}>
            <Plus size={14} />
            Add task
          </button>
        </header>

        {courseTasks.length === 0 ? (
          <EmptyState icon={ListChecks} title="No tasks yet" message="Add the first assignment, quiz or reading for this course.">
            <button className="btn btn-primary" onClick={() => openTaskForm({ defaultCourseId: course.id })}>
              <Plus size={16} />
              Add task
            </button>
          </EmptyState>
        ) : (
          <div className="task-list">
            {courseTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                course={course}
                showCourse={false}
                onEdit={(item) => openTaskForm({ task: item })}
                onDelete={(item) => askDeleteTask(item)}
                onStatusChange={changeTaskStatus}
              />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
