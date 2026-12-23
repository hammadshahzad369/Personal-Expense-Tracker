import { useEffect, useState } from 'react'
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from './api/transactions.js'
import FilterBar from './components/FilterBar.jsx'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import SummaryCards from './components/SummaryCards.jsx'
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
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [notice, setNotice] = useState(null)

  const visibleTransactions = transactions.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      item.title.toLowerCase().includes(search.trim().toLowerCase()),
  )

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

  // The confirmation stays long enough to read, then clears itself.
  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(null), 5000)
    return () => clearTimeout(timer)
  }, [notice])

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
      setNotice({ text: `“${updated.title}” updated` })
    } else {
      const created = await createTransaction(values)
      setTransactions((current) => sortNewestFirst([...current, created]))
      setNotice({ text: `“${created.title}” added` })
    }
  }

  async function handleDelete({ _id: id, title }) {
    await deleteTransaction(id)
    setTransactions((current) => current.filter((item) => item._id !== id))
    setEditing((current) => (current?._id === id ? null : current))
    setNotice({ text: `“${title}” deleted` })
  }

  return (
    <div className="page">
      <Header />
      <main>
        {loading || loadError ? (
          <StatusMessage loading={loading} error={loadError} onRetry={handleRetry} />
        ) : (
          <>
            {/* The totals use every record, so filtering never changes the balance. */}
            <SummaryCards transactions={transactions} />
            {/* The key gives the form fresh values when a different record is edited. */}
            <TransactionForm
              key={editing?._id ?? 'new'}
              transaction={editing}
              onSave={handleSave}
              onCancel={() => setEditing(null)}
            />
            {/* The list gets the main column. Filters are optional, so they sit at the side. */}
            <div className="columns">
              <FilterBar
                transactions={transactions}
                search={search}
                category={category}
                onSearchChange={setSearch}
                onCategoryChange={setCategory}
              />
              <section className="transactions" aria-labelledby="list-heading">
                <div className="list-header">
                  <h2 id="list-heading">Transactions</h2>
                  <p role="status">
                    {visibleTransactions.length < transactions.length &&
                      `Showing ${visibleTransactions.length} of ${transactions.length}`}
                  </p>
                </div>
                <TransactionList
                  transactions={visibleTransactions}
                  emptyMessage={
                    transactions.length === 0
                      ? 'No transactions yet. Add your first one above.'
                      : 'No transactions match your filters.'
                  }
                  editingId={editing?._id}
                  onEdit={setEditing}
                  onDelete={handleDelete}
                />
              </section>
            </div>
          </>
        )}
      </main>
      {/* Always on the page, so screen readers announce each new message. */}
      <div className="notice" role="status">
        {notice && <p>{notice.text}</p>}
      </div>
    </div>
  )
}
