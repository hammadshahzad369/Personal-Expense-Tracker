export default function StatusMessage({ loading, error, onRetry }) {
  if (loading) {
    return (
      <p className="status" role="status">
        Loading…
      </p>
    )
  }

  return (
    <div className="status status-error" role="alert">
      <p>{error}</p>
      <button type="button" className="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}
