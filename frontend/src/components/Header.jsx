import { useState } from 'react'

export default function Header({ user, onLogOut }) {
  const [error, setError] = useState('')

  async function handleClick() {
    setError('')
    try {
      await onLogOut()
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <header className="header">
      <div>
        <h1>Personal Expense Tracker</h1>
        <p>Record what comes in and what goes out.</p>
      </div>
      {user && (
        <div className="account">
          <span>{user.email}</span>
          <button type="button" className="button" onClick={handleClick}>
            Log out
          </button>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}
    </header>
  )
}
