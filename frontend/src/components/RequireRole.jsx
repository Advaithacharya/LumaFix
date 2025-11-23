import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

function getUser(){
  try {
    const raw = localStorage.getItem('token')
    if (!raw) return null
    // Trust backend-provided role via session endpoints if needed; for now we keep simple
    const role = localStorage.getItem('role')
    const user = role ? { role } : null
    return user
  } catch { return null }
}

export default function RequireRole({ roles, children }){
  const location = useLocation()
  const [ok, setOk] = React.useState(null)

  React.useEffect(()=>{
    const u = getUser()
    if (!u) setOk(false)
    else setOk(roles.includes(u.role))
  },[roles])

  if (ok == null) return null
  if (!ok) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}
