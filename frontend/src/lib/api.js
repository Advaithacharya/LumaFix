import axios from 'axios'
import { apiBase } from './env'

// Ensure all API calls target the Express prefix
const base = apiBase().replace(/\/+$/, '') + '/api'

export const api = axios.create({ baseURL: base, withCredentials: true })

// Attach JWT from localStorage on each request
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token) config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` }
  } catch {}
  return config
})
