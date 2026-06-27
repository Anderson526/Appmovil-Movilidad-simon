import api from './api'

export async function login(username, password) {
  return api.request('/api/login', { method: 'POST', body: { username, password } })
}

export async function register(username, password, full_name) {
  return api.request('/api/register', { method: 'POST', body: { username, password, full_name } })
}

export async function getStats() {
  return api.request('/api/stats', { method: 'GET' })
}

export async function getHistory() {
  return api.request('/api/history', { method: 'GET' })
}

export async function getAlerts() {
  return api.request('/api/alerts', { method: 'GET' })
}
