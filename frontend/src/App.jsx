import { useEffect, useState } from 'react'
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from './api/transactions.js'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import TransactionList from './components/TransactionList.jsx'

// Newest date first. Records on the same day keep the latest one on top.
function sortNewestFirst(transactions) {
  return [...transactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
  )
}

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [editing, setEditing] = useState(null)

  // Runs when the page opens, and again each time Retry changes the attempt.
  useEffect(() => {
    let ignore = false

    getTransactions()
      .then((data) => {
        if (!ignore) setTransactions(data)
      })
      .catch(() => {
        if (!ignore) setLoadError('Could not load transactions. Please try again.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  function handleRetry() {
    setLoading(true)
    setLoadError('')
    setAttempt((current) => current + 1)
  }

  async function handleSave(values) {
    if (editing) {
      const updated = await updateTransaction(editing._id, values)
      setTransactions((current) =>
        sortNewestFirst(current.map((item) => (item._id === updated._id ? updated : item))),
      )
      setEditing(null)
    } else {
      const created = await createTransaction(values)
      setTransactions((current) => sortNewestFirst([...current, created]))
    }
  }

  async function handleDelete(id) {
    await deleteTransaction(id)
    setTransactions((current) => current.filter((item) => item._id !== id))
    setEditing((current) => (current?._id === id ? null : current))
  }

  return (
    <div className="page">
      <Header />
      <main>
        {loading || loadError ? (
          <StatusMessage loading={loading} error={loadError} onRetry={handleRetry} />
        ) : (
          <div className="columns">
            {/* The key gives the form fresh values when a different record is edited. */}
            <TransactionForm
              key={editing?._id ?? 'new'}
              transaction={editing}
              onSave={handleSave}
              onCancel={() => setEditing(null)}
            />
            <section className="panel" aria-labelledby="list-heading">
              <h2 id="list-heading">Transactions</h2>
              <TransactionList
                transactions={transactions}
                emptyMessage="No transactions yet. Add your first one."
                editingId={editing?._id}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
