// VITE_API_URL wins. Without it, use the local API in development and the live one in a build.
const DEFAULT_URL = import.meta.env.DEV
  ? 'http://localhost:5000'
  : 'https://backend-ivory-two-49.vercel.app'
const BASE_URL = (import.meta.env.VITE_API_URL || DEFAULT_URL).trim().replace(/\/+$/, '')
const API_URL = `${BASE_URL}/api/transactions`

// Sends a request and turns every failure into an Error with a readable message.
async function request(path = '', options = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, options)
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  if (response.status === 204) return null

  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(body.message || 'Something went wrong. Please try again.')
    error.status = response.status
    error.fields = body.errors || {}
    throw error
  }
  return body
}

function withBody(method, transaction) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  }
}

export const getTransactions = () => request()
export const createTransaction = (transaction) => request('', withBody('POST', transaction))
export const updateTransaction = (id, transaction) =>
  request(`/${id}`, withBody('PUT', transaction))
export const deleteTransaction = (id) => request(`/${id}`, { method: 'DELETE' })
