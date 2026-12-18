export default function EmptyState({ icon: Icon, title, message, children }) {
  return (
    <div className="state-box">
      <span className="state-icon">
        <Icon size={22} />
      </span>
      <h3>{title}</h3>
      <p>{message}</p>
      {children && <div className="state-actions">{children}</div>}
    </div>
  )
}
