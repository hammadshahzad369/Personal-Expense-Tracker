import { CATEGORIES, TYPES } from '../constants.js'

const MAX_AMOUNT = 10_000_000_000

// Same rules and messages as the server. Returns one message per invalid field.
export function validateTransaction({ title, amount, category, date, type }) {
  const errors = {}
  const cleanTitle = title.trim()
  const number = Number(amount)

  if (!cleanTitle) errors.title = 'Title is required'
  else if (cleanTitle.length > 100) errors.title = 'Title must be 100 characters or less'

  if (amount === '' || !Number.isFinite(number)) errors.amount = 'Amount must be a number'
  else if (number <= 0) errors.amount = 'Amount must be greater than 0'
  else if (number < 0.01) errors.amount = 'Amount must be at least 0.01'
  else if (number >= MAX_AMOUNT) errors.amount = 'Amount is too large'

  if (!CATEGORIES.includes(category)) {
    errors.category = 'Category must be Food, Travel, Bills or Other'
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'A valid date is required'
  if (!TYPES.includes(type)) errors.type = 'Type must be Income or Expense'

  return errors
}
