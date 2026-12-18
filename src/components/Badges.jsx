import { Flag } from 'lucide-react'
import { PRIORITIES, STATUSES, getLabel } from '../utils/constants'

export function PriorityBadge({ priority }) {
  return (
    <span className={`priority priority-${priority}`}>
      <Flag size={12} />
      {getLabel(PRIORITIES, priority)}
    </span>
  )
}

export function StatusPill({ status }) {
  return (
    <span className={`status-pill status-${status}`}>
      <i />
      {getLabel(STATUSES, status)}
    </span>
  )
}
