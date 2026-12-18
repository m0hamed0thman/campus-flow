import { Link } from 'react-router-dom'

export default function StatCard({ icon: Icon, label, value, tone = 'indigo', to }) {
  const content = (
    <>
      <span className={`stat-icon tone-${tone}`}>
        <Icon size={18} />
      </span>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </>
  )

  return to ? (
    <Link to={to} className="stat">
      {content}
    </Link>
  ) : (
    <div className="stat">{content}</div>
  )
}
