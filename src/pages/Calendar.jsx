import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { WEEK_STARTS_ON } from '../utils/constants'
import { formatLongDate, parseDateKey, toDateKey, todayKey } from '../utils/dates'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import TaskItem from '../components/TaskItem'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function shiftMonth(date, offset) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1)
}

export default function Calendar() {
  const { tasks, courses, changeTaskStatus } = useData()
  const { openTaskForm, askDeleteTask } = useModals()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialDate = parseDateKey(searchParams.get('date') || todayKey())
  const [month, setMonth] = useState(() => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(initialDate))

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const offset = (first.getDay() - WEEK_STARTS_ON + 7) % 7
    const start = new Date(first)
    start.setDate(first.getDate() - offset)
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start)
      date.setDate(start.getDate() + index)
      const key = toDateKey(date)
      return { key, number: date.getDate(), inMonth: date.getMonth() === month.getMonth(), tasks: tasks.filter((task) => task.dueDate === key) }
    })
  }, [month, tasks])

  const selectedTasks = tasks.filter((task) => task.dueDate === selectedDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.title.localeCompare(b.title))
  const monthLabel = month.toLocaleDateString('en', { month: 'long', year: 'numeric' })
  const courseOf = (task) => courses.find((course) => course.id === task.courseId)

  function selectDate(key) {
    setSelectedDate(key)
    setSearchParams({ date: key }, { replace: true })
    const date = parseDateKey(key)
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1))
  }

  function moveMonth(offset) {
    const next = shiftMonth(month, offset)
    setMonth(next)
    const date = new Date(next.getFullYear(), next.getMonth(), Math.min(parseDateKey(selectedDate).getDate(), new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate()))
    setSelectedDate(toDateKey(date))
    setSearchParams({ date: toDateKey(date) }, { replace: true })
  }

  return <>
    <PageHeader title="Calendar" subtitle="Plan your deadlines month by month">
      <button className="btn btn-primary" onClick={() => openTaskForm({ defaultDueDate: selectedDate })}><Plus size={16} />New task</button>
    </PageHeader>
    <div className="calendar-layout">
      <section className="panel calendar" aria-label="Monthly calendar">
        <div className="calendar-bar">
          <strong>{monthLabel}</strong>
          <div className="calendar-nav">
            <button className="icon-btn" aria-label="Previous month" onClick={() => moveMonth(-1)}><ChevronLeft size={18} /></button>
            <button className="btn btn-ghost btn-sm" onClick={() => selectDate(todayKey())}>Today</button>
            <button className="icon-btn" aria-label="Next month" onClick={() => moveMonth(1)}><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="calendar-grid">
          {Array.from({ length: 7 }, (_, index) => <div className="calendar-weekday" key={index}>{weekdays[(index + WEEK_STARTS_ON) % 7]}</div>)}
          {days.map((day) => <button key={day.key} className={['cal-cell', !day.inMonth && 'outside', day.key === selectedDate && 'selected', day.key === todayKey() && 'today'].filter(Boolean).join(' ')} onClick={() => selectDate(day.key)} aria-label={`${formatLongDate(day.key)}${day.tasks.length ? `, ${day.tasks.length} tasks` : ''}`} aria-pressed={day.key === selectedDate}>
            <span className="cal-day">{day.number}</span>
            <span className="cal-chips">{day.tasks.slice(0, 2).map((task) => <span key={task.id} className={['cal-chip', task.status === 'completed' && 'done'].filter(Boolean).join(' ')} style={{ '--course': courseOf(task)?.color || 'var(--accent)' }}>{task.title}</span>)}{day.tasks.length > 2 && <small className="cal-more">+{day.tasks.length - 2} more</small>}</span>
            <span className="cal-dots">{day.tasks.slice(0, 4).map((task) => <i key={task.id} style={{ background: courseOf(task)?.color || 'var(--accent)' }} />)}</span>
          </button>)}
        </div>
      </section>
      <section className="panel day-panel">
        <header className="panel-head"><div><h2>{formatLongDate(selectedDate)}</h2><span className="panel-hint">{selectedTasks.length} {selectedTasks.length === 1 ? 'task' : 'tasks'}</span></div></header>
        {selectedTasks.length ? <div className="task-list">{selectedTasks.map((task) => <TaskItem key={task.id} task={task} course={courseOf(task)} onEdit={(item) => openTaskForm({ task: item })} onDelete={(item) => askDeleteTask(item)} onStatusChange={changeTaskStatus} />)}</div> : <EmptyState title="No tasks for this day" message="Choose another date or add a task here."><button className="btn btn-primary btn-sm" onClick={() => openTaskForm({ defaultDueDate: selectedDate })}><Plus size={14} />Add task</button></EmptyState>}
      </section>
    </div>
  </>
}
