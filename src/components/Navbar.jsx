import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Menu, Plus, Search } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useModals } from '../context/ModalContext'
import { daysBetween, dueLabel, todayKey } from '../utils/dates'
import Avatar from './Avatar'

export default function Navbar({ onMenuClick }) {
  const { tasks, profile } = useData()
  const { openTaskForm } = useModals()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [bellOpen, setBellOpen] = useState(false)
  const bellRef = useRef(null)

  // Close the notifications panel when the user clicks anywhere outside it
  useEffect(() => {
    function handleClickOutside(event) {
      if (bellRef.current && !bellRef.current.contains(event.target)) setBellOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const alerts = tasks
    .filter((task) => task.status !== 'completed' && daysBetween(todayKey(), task.dueDate) <= 2)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  function handleSearch(event) {
    event.preventDefault()
    const term = query.trim()
    navigate(term ? `/tasks?q=${encodeURIComponent(term)}` : '/tasks')
  }

  return (
    <header className="navbar">
      <button className="icon-btn menu-btn" aria-label="Open navigation" onClick={onMenuClick}>
        <Menu size={20} />
      </button>

      <form className="navbar-search" role="search" onSubmit={handleSearch}>
        <Search size={16} />
        <input type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" aria-label="Search tasks" />
      </form>

      <div className="navbar-actions">
        <button className="btn btn-primary" onClick={() => openTaskForm()}>
          <Plus size={16} />
          <span className="hide-sm">New task</span>
        </button>

        <div className="bell" ref={bellRef}>
          <button className="icon-btn" aria-label="Notifications" aria-expanded={bellOpen} onClick={() => setBellOpen((open) => !open)}>
            <Bell size={19} />
            {alerts.length > 0 && <span className="bell-count">{alerts.length}</span>}
          </button>

          {bellOpen && (
            <div className="bell-panel">
              <h3>Needs attention</h3>
              {alerts.length === 0 && <p className="bell-empty">Nothing is due in the next 2 days.</p>}
              {alerts.slice(0, 6).map((task) => (
                <Link key={task.id} to={`/tasks/${task.id}`} className="bell-item" onClick={() => setBellOpen(false)}>
                  <span>{task.title}</span>
                  <small className={task.dueDate < todayKey() ? 'due-overdue' : ''}>{dueLabel(task)}</small>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link to="/profile" className="navbar-avatar" aria-label="Open profile">
          <Avatar name={profile?.name} size={36} />
        </Link>
      </div>
    </header>
  )
}
