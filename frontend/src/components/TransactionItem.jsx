import { formatDate, formatMoney } from '../utils/format.js'

export default function TransactionItem({ transaction }) {
  const { title, amount, category, date, type } = transaction
  const isIncome = type === 'Income'

  return (
    <li className="item">
      <div className="item-main">
        <p className="item-title">{title}</p>
        <p className="item-meta">
          <span className={`tag tag-${category.toLowerCase()}`}>{category}</span>
          <span>{type}</span>
          <time dateTime={date.slice(0, 10)}>{formatDate(date)}</time>
        </p>
      </div>
      <p className={`item-amount ${isIncome ? 'income' : 'expense'}`}>
        {isIncome ? '+' : '−'} {formatMoney(amount)}
      </p>
    </li>
  )
}
