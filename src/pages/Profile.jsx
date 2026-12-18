import { useState } from 'react'
import { Check, Moon, Sun } from 'lucide-react'
import { ACADEMIC_LEVELS } from '../utils/constants'
import { getTaskStats } from '../utils/stats'
import { useData } from '../context/DataContext'
import Avatar from '../components/Avatar'
import Field from '../components/Field'
import PageHeader from '../components/PageHeader'

export default function Profile() {
  const { profile, courses, tasks, saveProfile } = useData()
  const [form, setForm] = useState(() => ({ ...profile }))
  const [saving, setSaving] = useState(false)
  const stats = getTaskStats(tasks)

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.name === 'weeklyGoal' ? Number(event.target.value) : event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    await saveProfile(form)
    setSaving(false)
  }

  return <>
    <PageHeader title="Profile and settings" subtitle="Manage your academic details and study preferences" />
    <div className="profile-layout">
      <aside className="panel identity">
        <Avatar name={form.name} size={76} />
        <h2>{form.name || 'Your name'}</h2>
        <p>{form.email}</p>
        <p className="identity-school">{form.university}{form.faculty ? ` · ${form.faculty}` : ''}</p>
        <dl className="identity-stats">
          <div><dt>Courses</dt><dd>{courses.length}</dd></div>
          <div><dt>Tasks</dt><dd>{stats.total}</dd></div>
          <div><dt>Completed</dt><dd>{stats.completed}</dd></div>
        </dl>
      </aside>
      <form className="panel profile-form" onSubmit={submit}>
        <h2>Personal information</h2>
        <div className="form-grid">
          <Field label="Full name"><input className="input" name="name" value={form.name || ''} onChange={update} required /></Field>
          <Field label="Email"><input className="input" type="email" name="email" value={form.email || ''} onChange={update} /></Field>
          <Field label="University"><input className="input" name="university" value={form.university || ''} onChange={update} /></Field>
          <Field label="Faculty"><input className="input" name="faculty" value={form.faculty || ''} onChange={update} /></Field>
          <Field label="Academic level"><select className="input" name="level" value={form.level || ACADEMIC_LEVELS[0]} onChange={update}>{ACADEMIC_LEVELS.map((level) => <option key={level}>{level}</option>)}</select></Field>
          <Field label="Weekly task goal"><input className="input" type="number" name="weeklyGoal" min="1" max="100" value={form.weeklyGoal || 8} onChange={update} /></Field>
        </div>
        <Field label="About me"><textarea className="input textarea" name="bio" rows={3} value={form.bio || ''} onChange={update} /></Field>
        <h2>Appearance</h2>
        <div className="theme-options" role="group" aria-label="Color theme">
          {['light', 'dark'].map((theme) => <button key={theme} type="button" className={`theme-card ${form.theme === theme ? 'active' : ''}`} aria-pressed={form.theme === theme} onClick={() => setForm((current) => ({ ...current, theme }))}>
            <span className={`theme-preview theme-preview-${theme}`}><i /><b /><b /></span>
            <span className="theme-name">{theme === 'light' ? <Sun size={15} /> : <Moon size={15} />}{theme[0].toUpperCase() + theme.slice(1)}{form.theme === theme && <Check size={15} />}</span>
          </button>)}
        </div>
        <div className="form-footer"><button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
      </form>
    </div>
  </>
}
