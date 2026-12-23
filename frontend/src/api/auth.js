import { request, withBody } from './client.js'

export const getCurrentUser = () => request('/auth/me').then((body) => body.user)
export const signUp = (values) =>
  request('/auth/signup', withBody('POST', values)).then((body) => body.user)
export const logIn = (values) =>
  request('/auth/login', withBody('POST', values)).then((body) => body.user)
export const logOut = () => request('/auth/logout', { method: 'POST' })
