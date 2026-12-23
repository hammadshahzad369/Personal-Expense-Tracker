import { useCallback, useEffect, useState } from 'react'
import { getTransactions } from './api/transactions.js'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import TransactionList from './components/TransactionList.jsx'

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const loadTransactions = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      setTransactions(await getTransactions())
    } catch {
      setLoadError('Could not load transactions. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTransactions()
  }, [loadTransactions])

  return (
    <div className="page">
      <Header />
      <main>
        <section className="panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Transactions</h2>
          {loading || loadError ? (
            <StatusMessage loading={loading} error={loadError} onRetry={loadTransactions} />
          ) : (
            <TransactionList
              transactions={transactions}
              emptyMessage="No transactions yet. Add your first one."
            />
          )}
        </section>
      </main>
    </div>
  )
}
