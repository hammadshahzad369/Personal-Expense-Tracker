const number = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 2 })
const day = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatMoney = (amount) => `Rs ${number.format(amount)}`

// The API sends a full timestamp. Reading it in UTC keeps the day the user picked.
export const formatDate = (date) => day.format(new Date(date))
export const toDateInput = (date) => date.slice(0, 10)

export function today() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${String(now.getDate()).padStart(2, '0')}`
}
