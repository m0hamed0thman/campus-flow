import { useState } from 'react'
import { Check } from 'lucide-react'
import { useData } from '../context/DataContext'
import useAutoFocus from '../hooks/useAutoFocus'
import { COURSE_COLORS } from '../utils/constants'
import Field from './Field'

export default function CourseForm({ course, onClose }) {
  const { addCourse, editCourse } = useData()
  const nameRef = useAutoFocus()
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: course?.name ?? '',
    code: course?.code ?? '',
    instructor: course?.instructor ?? '',
    description: course?.description ?? '',
    color: course?.color ?? COURSE_COLORS[0],
  })

  function handleChange(event) {
    const { name, value } = event.target
    const cleanValue = name === 'code' ? value.toUpperCase() : value
    setForm((current) => ({ ...current, [name]: cleanValue }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function validate() {
    const found = {}
    if (!form.name.trim()) found.name = 'Enter the course name.'
    if (!form.code.trim()) found.code = 'Enter the course code.'
    if (!form.instructor.trim()) found.instructor = 'Enter the instructor name.'
    setErrors(found)
    return Object.keys(found).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    const data = {
      name: form.name.trim(),
      code: form.code.trim(),
      instructor: form.instructor.trim(),
      description: form.description.trim(),
      color: form.color,
    }

    setSaving(true)
    const saved = course ? await editCourse(course.id, { ...course, ...data }) : await addCourse(data)
    setSaving(false)
    if (saved) onClose()
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <Field label="Course name" error={errors.name}>
          <input ref={nameRef} className="input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Data Structures" />
        </Field>
        <Field label="Course code" error={errors.code}>
          <input className="input" name="code" value={form.code} onChange={handleChange} placeholder="e.g. CS201" />
        </Field>
      </div>

      <Field label="Instructor" error={errors.instructor}>
        <input className="input" name="instructor" value={form.instructor} onChange={handleChange} placeholder="e.g. Dr. Sara Adel" />
      </Field>

      <Field label="Description">
        <textarea className="input textarea" name="description" rows={3} value={form.description} onChange={handleChange} placeholder="What is this course about?" />
      </Field>

      <div className="field">
        <span className="field-label">Course colour</span>
        <div className="swatches">
          {COURSE_COLORS.map((color) => (
            <button
              type="button"
              key={color}
              className={form.color === color ? 'swatch active' : 'swatch'}
              style={{ background: color }}
              aria-label={`Use colour ${color}`}
              aria-pressed={form.color === color}
              onClick={() => setForm((current) => ({ ...current, color }))}
            >
              {form.color === color && <Check size={14} />}
            </button>
          ))}
        </div>
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : course ? 'Save changes' : 'Create course'}
        </button>
      </div>
    </form>
  )
}
