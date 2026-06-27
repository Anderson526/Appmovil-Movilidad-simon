import AsyncStorage from '@react-native-async-storage/async-storage'
import { Platform } from 'react-native'

function resolveApiBase() {
  // Allow runtime override via global (useful for Expo devtools)
  if (global?.API_BASE) return global.API_BASE

  // Platform-specific defaults
  if (Platform.OS === 'android') return 'http://10.0.2.2:3000'
  if (Platform.OS === 'ios') return 'http://localhost:3000'
  if (Platform.OS === 'web') {
    try {
      const host = window.location.hostname || 'localhost'
      const proto = window.location.protocol || 'http:'
      return `${proto}//${host}:3000`
    } catch (e) {
      return 'http://localhost:3000'
    }
  }
  return 'http://localhost:3000'
}

const API_BASE = resolveApiBase()

async function request(path, options = {}) {
  const token = await AsyncStorage.getItem('fm_token')
  const headers = options.headers || {}
  if (token) headers['Authorization'] = `Bearer ${token}`
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(options.body)
  }

  let res
  try {
    res = await fetch(API_BASE + path, { ...options, headers })
  } catch (networkError) {
    throw { error: 'Network error', detail: networkError.message, host: API_BASE }
  }

  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch(e) { data = text }
  if (!res.ok) throw data || { error: 'Request failed', status: res.status }
  return data
}

export default { request, API_BASE }
