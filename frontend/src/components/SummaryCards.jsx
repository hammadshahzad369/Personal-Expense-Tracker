import { formatMoney } from '../utils/format.js'

function total(transactions, type) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((sum, transaction) => sum + transaction.amount, 0)
}

// Laid out as a sum: income minus expense equals balance.
export default function SummaryCards({ transactions }) {
  const income = total(transactions, 'Income')
  const expense = total(transactions, 'Expense')
  const balance = income - expense

  return (
    <section className="summary" aria-label="Summary">
      <div className="card">
        <h2>Total Income</h2>
        <p className="income">{formatMoney(income)}</p>
      </div>
      <span className="operator" aria-hidden="true">
        −
      </span>
      <div className="card">
        <h2>Total Expense</h2>
        <p className="expense">{formatMoney(expense)}</p>
      </div>
      <span className="operator" aria-hidden="true">
        =
      </span>
      <div className={balance < 0 ? 'card card-balance negative' : 'card card-balance'}>
        <h2>Balance</h2>
        <p>{formatMoney(balance)}</p>
      </div>
    </section>
  )
}
