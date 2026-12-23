import { formatMoney } from '../utils/format.js'

function total(transactions, type) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((sum, transaction) => sum + transaction.amount, 0)
}

// The balance comes first and largest, because it is what people open the app to check.
export default function SummaryCards({ transactions }) {
  const income = total(transactions, 'Income')
  const expense = total(transactions, 'Expense')
  const balance = income - expense

  return (
    <section className="summary" aria-label="Summary">
      <div className="summary-balance">
        <h2>Balance</h2>
        <p className={balance < 0 ? 'negative' : undefined}>{formatMoney(balance)}</p>
      </div>
      <div className="summary-total">
        <h2>Total Income</h2>
        <p className="income">{formatMoney(income)}</p>
      </div>
      <div className="summary-total">
        <h2>Total Expense</h2>
        <p>{formatMoney(expense)}</p>
      </div>
    </section>
  )
}
