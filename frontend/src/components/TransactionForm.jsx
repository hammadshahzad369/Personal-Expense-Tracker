import { useState } from 'react'
import { CATEGORIES, TYPES } from '../constants.js'
import { toDateInput, today } from '../utils/format.js'
import { validateTransaction } from '../utils/validate.js'
import Field from './Field.jsx'

function initialValues(transaction) {
  if (!transaction) {
    return { title: '', amount: '', category: 'Food', date: today(), type: 'Expense' }
  }
  return {
    title: transaction.title,
    amount: String(transaction.amount),
    category: transaction.category,
    date: toDateInput(transaction.date),
    type: transaction.type,
  }
}

// Adds a new record, or edits one when a transaction is passed in.
export default function TransactionForm({ transaction, onSave, onCancel }) {
  const [values, setValues] = useState(() => initialValues(transaction))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(transaction)
  // The button names what will be saved, so a wrong type is noticed before saving.
  const submitLabel = isEditing ? 'Update' : `Add ${values.type.toLowerCase()}`

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaveError('')

    const found = validateTransaction(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSaving(true)
    try {
      await onSave({ ...values, title: values.title.trim(), amount: Number(values.amount) })
      if (!isEditing) setValues(initialValues())
    } catch (error) {
      setErrors(error.fields || {})
      setSaveError(error.message)
    } finally {
      setSaving(false)
    }
  }

  // Shared props that connect each input to its value and its error message.
  const inputProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit transaction' : 'Add transaction'}</h2>

      {/* One row on a laptop, so a record can be added without scrolling. */}
      <div className="form-fields">
        <fieldset className="type-choice">
          <legend>Type</legend>
          <div className="type-options">
            {TYPES.map((type) => (
              <label key={type}>
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={values.type === type}
                  onChange={handleChange}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
          {errors.type && <p className="field-error">{errors.type}</p>}
        </fieldset>

        <Field id="title" label="Title" error={errors.title}>
          <input type="text" autoFocus={isEditing} autoComplete="off" {...inputProps('title')} />
        </Field>

        <Field id="amount" label="Amount (Rs)" error={errors.amount}>
          <input type="number" inputMode="decimal" min="0.01" step="any" {...inputProps('amount')} />
        </Field>

        <Field id="category" label="Category" error={errors.category}>
          <select {...inputProps('category')}>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </Field>

        <Field id="date" label="Date" error={errors.date}>
          <input type="date" {...inputProps('date')} />
        </Field>

        <div className="actions">
          <button type="submit" className="button button-primary" disabled={saving}>
            {saving ? 'Saving…' : submitLabel}
          </button>
          {isEditing && (
            <button type="button" className="button" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {saveError && (
        <p className="field-error" role="alert">
          {saveError}
        </p>
      )}
    </form>
  )
}
