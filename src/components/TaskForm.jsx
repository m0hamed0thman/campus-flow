import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import useAutoFocus from '../hooks/useAutoFocus'
import { PRIORITIES, STATUSES } from '../utils/constants'
import { todayKey } from '../utils/dates'
import Field from './Field'

export default function TaskForm({ task, defaultCourseId, defaultDueDate, onClose }) {
  const { courses, addTask, editTask } = useData()
  const titleRef = useAutoFocus()
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    title: task?.title ?? '',
    description: task?.description ?? '',
    courseId: String(task?.courseId ?? defaultCourseId ?? courses[0]?.id ?? ''),
    dueDate: task?.dueDate ?? defaultDueDate ?? todayKey(),
    priority: task?.priority ?? 'medium',
    status: task?.status ?? 'todo',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function validate() {
    const found = {}
    if (!form.title.trim()) found.title = 'Give the task a title.'
    if (!form.courseId) found.courseId = 'Choose a course.'
    if (!form.dueDate) found.dueDate = 'Pick a due date.'
    setErrors(found)
    return Object.keys(found).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    const data = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      courseId: Number(form.courseId),
    }

    setSaving(true)
    const saved = task ? await editTask(task, data) : await addTask(data)
    setSaving(false)
    if (saved) onClose()
  }

  if (courses.length === 0) {
    return (
      <div className="form-empty">
        <p>Every task belongs to a course. Create your first course, then come back to add tasks.</p>
        <Link to="/courses" className="btn btn-primary" onClick={onClose}>
          Go to courses
        </Link>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Title" error={errors.title}>
        <input ref={titleRef} className="input" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Finish lab report" />
      </Field>

      <Field label="Description">
        <textarea className="input textarea" name="description" rows={3} value={form.description} onChange={handleChange} placeholder="Optional notes about this task" />
      </Field>

      <div className="form-grid">
        <Field label="Course" error={errors.courseId}>
          <select className="input" name="courseId" value={form.courseId} onChange={handleChange}>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Due date" error={errors.dueDate}>
          <input className="input" type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </Field>

        <Field label="Priority">
          <select className="input" name="priority" value={form.priority} onChange={handleChange}>
            {PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Status">
          <select className="input" name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  )
}
