import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ListChecks, Plus, SearchX } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import useTaskFilters, { DEFAULT_FILTERS } from '../hooks/useTaskFilters'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import TaskFilters from '../components/TaskFilters'
import TaskItem from '../components/TaskItem'

// Links such as /tasks?q=lab or /tasks?status=overdue pre-fill the filters
function filtersFromUrl(searchParams) {
  return {
    ...DEFAULT_FILTERS,
    search: searchParams.get('q') || '',
    status: searchParams.get('status') || 'all',
    courseId: searchParams.get('course') || 'all',
  }
}

export default function Tasks() {
  const { courses, tasks, changeTaskStatus } = useData()
  const { openTaskForm, askDeleteTask } = useModals()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState(() => filtersFromUrl(searchParams))

  useEffect(() => {
    setFilters((current) => ({ ...filtersFromUrl(searchParams), priority: current.priority, sort: current.sort }))
  }, [searchParams])

  const visibleTasks = useTaskFilters(tasks, filters)

  function handleFilterChange(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS)
    setSearchParams({})
  }

  const courseOf = (task) => courses.find((course) => course.id === task.courseId)

  return (
    <>
      <PageHeader title="Tasks" subtitle={`Showing ${visibleTasks.length} of ${tasks.length} tasks`}>
        <button className="btn btn-primary" onClick={() => openTaskForm()}>
          <Plus size={16} />
          New task
        </button>
      </PageHeader>

      <TaskFilters filters={filters} onChange={handleFilterChange} onClear={clearFilters} courses={courses} tasks={tasks} />

      {tasks.length === 0 && (
        <EmptyState icon={ListChecks} title="No tasks yet" message="Capture your first assignment, quiz or reading to start tracking deadlines.">
          <button className="btn btn-primary" onClick={() => openTaskForm()}>
            <Plus size={16} />
            Create a task
          </button>
        </EmptyState>
      )}

      {tasks.length > 0 && visibleTasks.length === 0 && (
        <EmptyState icon={SearchX} title="No tasks match these filters" message="Try removing a filter or searching for a different title.">
          <button className="btn btn-ghost" onClick={clearFilters}>
            Clear filters
          </button>
        </EmptyState>
      )}

      {visibleTasks.length > 0 && (
        <div className="task-list panel">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              course={courseOf(task)}
              onEdit={(item) => openTaskForm({ task: item })}
              onDelete={(item) => askDeleteTask(item)}
              onStatusChange={changeTaskStatus}
            />
          ))}
        </div>
      )}
    </>
  )
}
