export function apiBase(){
  return import.meta.env.VITE_API_BASE || 'http://localhost:4000'
}

export function wsBase(){
  return import.meta.env.VITE_WS_BASE || 'ws://localhost:4000'
}
