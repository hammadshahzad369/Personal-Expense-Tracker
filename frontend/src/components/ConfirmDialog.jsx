import { useEffect, useRef, useState } from 'react'

export default function ConfirmDialog({ title, onConfirm, onClose }) {
  const dialogRef = useRef(null)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  async function handleConfirm() {
    setDeleting(true)
    setError('')
    try {
      await onConfirm()
    } catch (failure) {
      setError(failure.message)
      setDeleting(false)
    }
  }

  function handleCancel(event) {
    event.preventDefault()
    if (!deleting) onClose()
  }

  return (
    <dialog ref={dialogRef} className="dialog" aria-labelledby="dialog-title" onCancel={handleCancel}>
      <h2 id="dialog-title">Delete “{title}”?</h2>
      <p>This cannot be undone.</p>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button type="button" className="button" onClick={onClose} disabled={deleting}>
          Cancel
        </button>
        <button
          type="button"
          className="button button-danger"
          onClick={handleConfirm}
          disabled={deleting}
        >
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </dialog>
  )
}
