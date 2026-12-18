import { useState } from 'react'
import { BookOpen, LayoutGrid, List, Plus, SearchX } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { getCourseProgress } from '../utils/stats'
import CourseCard from '../components/CourseCard'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import SearchBar from '../components/SearchBar'

export default function Courses() {
  const { courses, tasks } = useData()
  const { openCourseForm, askDeleteCourse } = useModals()
  const [search, setSearch] = useState('')
  const [view, setView] = useState('grid')

  const term = search.trim().toLowerCase()
  const visibleCourses = courses.filter((course) =>
    [course.name, course.code, course.instructor].some((value) => value.toLowerCase().includes(term)),
  )

  return (
    <>
      <PageHeader title="Courses" subtitle={`${courses.length} ${courses.length === 1 ? 'course' : 'courses'} this semester`}>
        <button className="btn btn-primary" onClick={() => openCourseForm()}>
          <Plus size={16} />
          New course
        </button>
      </PageHeader>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, code or instructor" />
        <div className="view-toggle" role="group" aria-label="Course layout">
          <button className={view === 'grid' ? 'active' : ''} aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
            <LayoutGrid size={16} />
          </button>
          <button className={view === 'list' ? 'active' : ''} aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            <List size={16} />
          </button>
        </div>
      </div>

      {courses.length === 0 && (
        <EmptyState icon={BookOpen} title="No courses yet" message="Add your first course, then start attaching tasks to it.">
          <button className="btn btn-primary" onClick={() => openCourseForm()}>
            <Plus size={16} />
            Create a course
          </button>
        </EmptyState>
      )}

      {courses.length > 0 && visibleCourses.length === 0 && (
        <EmptyState icon={SearchX} title="No matching courses" message={`Nothing matches "${search}". Try a different name, code or instructor.`}>
          <button className="btn btn-ghost" onClick={() => setSearch('')}>
            Clear search
          </button>
        </EmptyState>
      )}

      <div className={view === 'grid' ? 'course-grid' : 'course-list'}>
        {visibleCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            view={view}
            progress={getCourseProgress(course.id, tasks)}
            onEdit={(item) => openCourseForm({ course: item })}
            onDelete={(item) => askDeleteCourse(item)}
          />
        ))}
      </div>
    </>
  )
}
