import { WifiOff, RefreshCw } from 'lucide-react'

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box state-error" role="alert">
      <span className="state-icon">
        <WifiOff size={22} />
      </span>
      <h3>Something went wrong</h3>
      <p>{message}</p>
      <div className="state-actions">
        <button className="btn btn-primary" onClick={onRetry}>
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    </div>
  )
}
