import { useState } from 'react'
import { formatDate, formatMoney, toDateInput } from '../utils/format.js'
import ConfirmDialog from './ConfirmDialog.jsx'

export default function TransactionItem({ transaction, isEditing, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const { _id, title, amount, category, date, type } = transaction
  const isIncome = type === 'Income'

  return (
    <li className={isEditing ? 'item item-editing' : 'item'}>
      <div className="item-main">
        <p className="item-title">{title}</p>
        <p className="item-meta">
          <span className={`tag tag-${category.toLowerCase()}`}>{category}</span>
          <span>{type}</span>
          <time dateTime={toDateInput(date)}>{formatDate(date)}</time>
        </p>
      </div>
      <p className={`item-amount ${isIncome ? 'income' : 'expense'}`}>
        {isIncome ? '+' : '−'} {formatMoney(amount)}
      </p>
      <div className="item-actions">
        <button
          type="button"
          className="button"
          aria-label={`Edit ${title}`}
          onClick={() => onEdit(transaction)}
        >
          Edit
        </button>
        <button
          type="button"
          className="button button-quiet-danger"
          aria-label={`Delete ${title}`}
          onClick={() => setConfirming(true)}
        >
          Delete
        </button>
      </div>
      {confirming && (
        <ConfirmDialog
          title={title}
          onConfirm={() => onDelete(_id)}
          onClose={() => setConfirming(false)}
        />
      )}
    </li>
  )
}
