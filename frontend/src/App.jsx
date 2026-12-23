import { useEffect, useState } from 'react'
import { getCurrentUser, logOut } from './api/auth.js'
import AuthForm from './components/AuthForm.jsx'
import Dashboard from './components/Dashboard.jsx'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  // Runs when the page opens, and again each time Retry changes the attempt.
  useEffect(() => {
    let ignore = false

    getCurrentUser()
      .then((current) => {
        if (!ignore) setUser(current)
      })
      .catch(() => {
        if (!ignore) setError('Could not reach the server. Please try again.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  useEffect(() => {
    const handleEnd = () => setUser(null)
    window.addEventListener('session-ended', handleEnd)
    return () => window.removeEventListener('session-ended', handleEnd)
  }, [])

  function handleRetry() {
    setLoading(true)
    setError('')
    setAttempt((current) => current + 1)
  }

  async function handleLogOut() {
    await logOut()
    setUser(null)
  }

  return (
    <div className="page">
      <Header user={user} onLogOut={handleLogOut} />
      <main>
        {loading || error ? (
          <StatusMessage loading={loading} error={error} onRetry={handleRetry} />
        ) : user ? (
          <Dashboard />
        ) : (
          <AuthForm onSuccess={setUser} />
        )}
      </main>
    </div>
  )
}
