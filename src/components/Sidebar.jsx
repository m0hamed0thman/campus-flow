import { NavLink } from 'react-router-dom'
import { BookOpen, CalendarDays, LayoutDashboard, ListChecks, Settings2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { getLastSevenDays } from '../utils/stats'
import Avatar from './Avatar'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/tasks', label: 'Tasks', icon: ListChecks },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
]

function linkClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link'
}

export default function Sidebar({ open }) {
  const { tasks, profile } = useData()
  const goal = profile?.weeklyGoal || 8
  const doneThisWeek = getLastSevenDays(tasks).reduce((sum, day) => sum + day.count, 0)
  const goalPercent = Math.min(100, Math.round((doneThisWeek / goal) * 100))

  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="brand">
        <Logo />
        <span>Campus Flow</span>
      </div>

      <nav className="nav" aria-label="Main navigation">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
            <link.icon size={18} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="week-goal">
          <div className="week-goal-head">
            <span>Weekly goal</span>
            <strong>
              {doneThisWeek}/{goal}
            </strong>
          </div>
          <div className="week-goal-bar">
            <span style={{ width: `${goalPercent}%` }} />
          </div>
          <p>tasks completed in the last 7 days</p>
        </div>

        <NavLink to="/profile" className={linkClass}>
          <Settings2 size={18} />
          Profile and settings
        </NavLink>

        <NavLink to="/profile" className="user-chip" tabIndex={-1} aria-hidden="true">
          <Avatar name={profile?.name} size={34} />
          <span>
            <strong>{profile?.name}</strong>
            <small>{profile?.level}</small>
          </span>
        </NavLink>
      </div>
    </aside>
  )
}
