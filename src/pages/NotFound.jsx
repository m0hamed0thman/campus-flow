import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found">
      <span className="not-found-code">404</span>
      <h1>This page wandered off</h1>
      <p>The address you opened does not match any page in Campus Flow. It may have been moved or typed incorrectly.</p>
      <div className="state-actions">
        <Link to="/" className="btn btn-primary">
          Back to dashboard
        </Link>
        <Link to="/tasks" className="btn btn-ghost">
          Browse tasks
        </Link>
      </div>
    </div>
  )
}
