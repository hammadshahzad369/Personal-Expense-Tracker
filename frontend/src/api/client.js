// The app and the API share one address: Vite forwards /api in development and
// Vercel does it on the live site. That keeps the login cookie first-party.

// Sends a request and turns every failure into an Error with a readable message.
export async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`/api${path}`, options)
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  if (response.status === 204) return null

  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    // The session ended while the app was open, so show the login page again.
    if (response.status === 401 && !path.startsWith('/auth/')) {
      window.dispatchEvent(new Event('session-ended'))
    }
    const error = new Error(body.message || 'Something went wrong. Please try again.')
    error.status = response.status
    error.fields = body.errors || {}
    throw error
  }
  return body
}

export function withBody(method, data) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }
}
