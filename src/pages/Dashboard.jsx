import { Link } from 'react-router-dom'
import { BookOpen, CalendarDays, CircleCheck, ListChecks, Loader, Plus, FolderPlus, CalendarCheck } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { daysBetween, getGreeting, timeAgo, toDateKey, todayKey } from '../utils/dates'
import { getLastSevenDays, getTaskStats } from '../utils/stats'
import DeadlineItem from '../components/DeadlineItem'
import EmptyState from '../components/EmptyState'
import ProgressBar from '../components/ProgressBar'
import ProgressRing from '../components/ProgressRing'
import StatCard from '../components/StatCard'
import { StatusPill } from '../components/Badges'

function buildSummary(stats, dueSoon) {
  if (stats.total === 0) return 'Your workspace is empty. Add a course and your first task to get started.'
  const parts = []
  if (stats.overdue > 0) parts.push(`${stats.overdue} overdue ${stats.overdue === 1 ? 'task needs' : 'tasks need'} attention`)
  if (dueSoon > 0) parts.push(`${dueSoon} ${dueSoon === 1 ? 'task is' : 'tasks are'} due in the next 7 days`)
  if (parts.length === 0) return 'Nothing urgent right now. A good moment to plan ahead.'
  return `${parts.join(' and ')}.`
}

// The next seven days, each with the tasks due that day
function buildWeekAhead(tasks) {
  const days = []
  for (let offset = 0; offset < 7; offset += 1) {
    const date = new Date()
    date.setDate(date.getDate() + offset)
    const key = toDateKey(date)
    days.push({
      key,
      isToday: offset === 0,
      weekday: date.toLocaleDateString('en-GB', { weekday: 'short' }),
      dayNumber: date.getDate(),
      tasks: tasks.filter((task) => task.dueDate === key && task.status !== 'completed'),
    })
  }
  return days
}

export default function Dashboard() {
  const { courses, tasks, profile } = useData()
  const { openTaskForm, openCourseForm } = useModals()

  const stats = getTaskStats(tasks)
  const week = getLastSevenDays(tasks)
  const weekTotal = week.reduce((sum, day) => sum + day.count, 0)
  const weekMax = Math.max(...week.map((day) => day.count), 3)
  const goal = profile.weeklyGoal || 8
  const goalPercent = Math.min(100, Math.round((weekTotal / goal) * 100))
  const weekAhead = buildWeekAhead(tasks)

  const courseOf = (task) => courses.find((course) => course.id === task.courseId)
  const dueSoon = tasks.filter((task) => task.status !== 'completed' && daysBetween(todayKey(), task.dueDate) >= 0 && daysBetween(todayKey(), task.dueDate) <= 7).length
  const upcoming = tasks
    .filter((task) => task.status !== 'completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)
  const recent = [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5)
  const firstName = profile.name.split(' ')[0]

  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-top">
          <div>
            <h1>
              {getGreeting()}, {firstName}
            </h1>
            <p>{buildSummary(stats, dueSoon)}</p>
          </div>
          <div className="page-actions">
            <button className="btn btn-primary" onClick={() => openTaskForm()}>
              <Plus size={16} />
              New task
            </button>
            <button className="btn btn-ghost" onClick={() => openCourseForm()}>
              <FolderPlus size={16} />
              New course
            </button>
            <Link to="/calendar" className="btn btn-ghost">
              <CalendarDays size={16} />
              Calendar
            </Link>
          </div>
        </div>

        <div className="week-rail" aria-label="The week ahead">
          {weekAhead.map((day) => (
            <Link key={day.key} to={`/calendar?date=${day.key}`} className={day.isToday ? 'rail-day today' : 'rail-day'}>
              <span className="rail-weekday">{day.isToday ? 'Today' : day.weekday}</span>
              <span className="rail-number">{day.dayNumber}</span>
              <span className="rail-dots">
                {day.tasks.length === 0 && <small>Free</small>}
                {day.tasks.slice(0, 4).map((task) => (
                  <i key={task.id} style={{ background: courseOf(task)?.color }} />
                ))}
                {day.tasks.length > 4 && <small>+{day.tasks.length - 4}</small>}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stat-strip" aria-label="Overview">
        <StatCard icon={BookOpen} label="Courses" value={courses.length} tone="indigo" to="/courses" />
        <StatCard icon={ListChecks} label="Total tasks" value={stats.total} tone="slate" to="/tasks" />
        <StatCard icon={Loader} label="In progress" value={stats.inProgress} tone="amber" to="/tasks?status=in-progress" />
        <StatCard icon={CircleCheck} label="Completed" value={stats.completed} tone="green" to="/tasks?status=completed" />
      </section>

      <div className="dash-grid">
        <div className="dash-col">
          <section className="panel">
            <header className="panel-head">
              <h2>Upcoming deadlines</h2>
              <Link to="/tasks" className="text-link">
                All tasks
              </Link>
            </header>
            {upcoming.length === 0 ? (
              <EmptyState icon={CalendarCheck} title="No open deadlines" message="Every task is done. Add a new one when something comes up.">
                <button className="btn btn-primary btn-sm" onClick={() => openTaskForm()}>
                  <Plus size={14} />
                  New task
                </button>
              </EmptyState>
            ) : (
              <div className="deadline-list">
                {upcoming.map((task) => (
                  <DeadlineItem key={task.id} task={task} course={courseOf(task)} />
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <header className="panel-head">
              <h2>Recently updated</h2>
            </header>
            {recent.length === 0 ? (
              <p className="panel-empty">Updates to your tasks will show up here.</p>
            ) : (
              <ul className="recent-list">
                {recent.map((task) => (
                  <li key={task.id}>
                    <Link to={`/tasks/${task.id}`}>{task.title}</Link>
                    <StatusPill status={task.status} />
                    <time>{timeAgo(task.updatedAt)}</time>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="dash-col">
          <section className="panel">
            <header className="panel-head">
              <h2>Overall progress</h2>
            </header>
            <div className="progress-overview">
              <ProgressRing value={stats.percent}>
                <strong>{stats.percent}%</strong>
                <span>complete</span>
              </ProgressRing>
              <ul className="breakdown">
                <li>
                  <span>To do</span>
                  <strong>{stats.todo}</strong>
                  <ProgressBar value={stats.total ? (stats.todo / stats.total) * 100 : 0} color="var(--c-todo)" />
                </li>
                <li>
                  <span>In progress</span>
                  <strong>{stats.inProgress}</strong>
                  <ProgressBar value={stats.total ? (stats.inProgress / stats.total) * 100 : 0} color="var(--c-progress)" />
                </li>
                <li>
                  <span>Completed</span>
                  <strong>{stats.completed}</strong>
                  <ProgressBar value={stats.total ? (stats.completed / stats.total) * 100 : 0} color="var(--c-done)" />
                </li>
              </ul>
            </div>
            {stats.overdue > 0 && (
              <Link to="/tasks?status=overdue" className="overdue-note">
                {stats.overdue} overdue {stats.overdue === 1 ? 'task' : 'tasks'}. Review them
              </Link>
            )}
          </section>

          <section className="panel">
            <header className="panel-head">
              <h2>Weekly study progress</h2>
              <span className="panel-hint">Last 7 days</span>
            </header>
            <div className="week-chart">
              {week.map((day) => (
                <div key={day.key} className={day.isToday ? 'bar-col today' : 'bar-col'}>
                  <span className="bar-count">{day.count || ''}</span>
                  <span className="bar-track">
                    <span className="bar-fill" style={{ height: `${(day.count / weekMax) * 100}%` }} />
                  </span>
                  <span className="bar-label">{day.label}</span>
                </div>
              ))}
            </div>
            <div className="week-summary">
              <p>
                <strong>{weekTotal}</strong> of {goal} tasks completed this week
              </p>
              <ProgressBar value={goalPercent} color="var(--accent)" />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
