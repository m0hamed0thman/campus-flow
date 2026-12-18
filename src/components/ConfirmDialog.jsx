import { TriangleAlert } from 'lucide-react'
import Modal from './Modal'
import useAutoFocus from '../hooks/useAutoFocus'

// Reusable confirmation popup for destructive actions (built on the portal-based Modal).
export default function ConfirmDialog({ title, message, confirmLabel = 'Delete', busy = false, onConfirm, onCancel }) {
  const cancelRef = useAutoFocus()

  return (
    <Modal title={title} onClose={onCancel} size="sm">
      <div className="confirm">
        <span className="confirm-icon">
          <TriangleAlert size={20} />
        </span>
        <p>{message} This cannot be undone.</p>
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost" ref={cancelRef} onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
          {busy ? 'Deleting...' : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
