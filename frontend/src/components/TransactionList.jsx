import TransactionItem from './TransactionItem.jsx'

export default function TransactionList({ transactions, emptyMessage }) {
  if (transactions.length === 0) return <p className="status">{emptyMessage}</p>

  return (
    <ul className="list">
      {transactions.map((transaction) => (
        <TransactionItem key={transaction._id} transaction={transaction} />
      ))}
    </ul>
  )
}
