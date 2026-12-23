import { useState } from 'react'
import { logIn, signUp } from '../api/auth.js'
import Field from './Field.jsx'

const MIN_PASSWORD = 10

// One form for both jobs: logging in, and creating an account.
export default function AuthForm({ onSuccess }) {
  const [isNew, setIsNew] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)

  function handleSwitch() {
    setIsNew((current) => !current)
    setErrors({})
    setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const found = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) found.email = 'Enter a valid email address'
    if (!password) found.password = 'Password is required'
    else if (isNew && password.length < MIN_PASSWORD) {
      found.password = `Password must be at least ${MIN_PASSWORD} characters`
    }
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    try {
      onSuccess(await (isNew ? signUp : logIn)({ email: email.trim(), password }))
    } catch (error) {
      setErrors(error.fields || {})
      setFormError(error.message)
      setSending(false)
    }
  }

  const describe = (name) => ({
    id: name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form className="form form-auth" onSubmit={handleSubmit} noValidate>
      <h2>{isNew ? 'Create an account' : 'Log in'}</h2>

      <Field id="email" label="Email" error={errors.email}>
        <input
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          {...describe('email')}
        />
      </Field>

      <Field
        id="password"
        label={isNew ? `Password (at least ${MIN_PASSWORD} characters)` : 'Password'}
        error={errors.password}
      >
        <input
          type="password"
          autoComplete={isNew ? 'new-password' : 'current-password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          {...describe('password')}
        />
      </Field>

      {formError && (
        <p className="field-error" role="alert">
          {formError}
        </p>
      )}

      <div className="actions">
        <button type="submit" className="button button-primary" disabled={sending}>
          {sending ? 'Please wait…' : isNew ? 'Create account' : 'Log in'}
        </button>
        <button type="button" className="button" onClick={handleSwitch} disabled={sending}>
          {isNew ? 'I have an account' : 'Create an account'}
        </button>
      </div>
    </form>
  )
}
