import { request, withBody } from './client.js'

export const getTransactions = () => request('/transactions')
export const createTransaction = (transaction) =>
  request('/transactions', withBody('POST', transaction))
export const updateTransaction = (id, transaction) =>
  request(`/transactions/${id}`, withBody('PUT', transaction))
export const deleteTransaction = (id) => request(`/transactions/${id}`, { method: 'DELETE' })
