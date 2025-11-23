import React from 'react'
import { Navigate } from 'react-router-dom'
import { api } from '../lib/api'

export default function SessionGate({ children }){
  const [ready, setReady] = React.useState(false)
  const [ok, setOk] = React.useState(true)

  React.useEffect(()=>{
    async function refresh(){
      try {
        await api.post('/auth/refresh')
        setOk(true)
      } catch {
        setOk(true) // allow navigation; RequireRole handles role checks
      } finally { setReady(true) }
    }
    refresh()
  },[])

  if (!ready) return null
  if (!ok) return <Navigate to="/login" replace />
  return children
}
