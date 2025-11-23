import React from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { api } from '../lib/api'
import { useToast } from './toast/ToastProvider'

export default function TopBar(){
  const nav = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  async function logout(){
    try { await api.post('/auth/logout') } catch {}
    localStorage.removeItem('token'); localStorage.removeItem('role')
    toast('Logged out')
    nav('/login')
  }
  // Hide back on root and on dashboard root pages where back would not be useful
  const hideBack = location.pathname === '/' || location.pathname === '/admin' || location.pathname === '/it' || location.pathname === '/reporter'
  return (
    <header className="p-4 flex items-center justify-between">
      {!hideBack && (
        <button
          onClick={()=>{
            try {
              // If history length is 1, there is nowhere useful to go back to in SPA — redirect to dashboard instead
              if ((window.history && window.history.length) <= 1) {
                // navigate to a sensible landing depending on role/path
                if (location.pathname.startsWith('/reporter')) nav('/reporter')
                else if (location.pathname.startsWith('/it')) nav('/it')
                else if (location.pathname.startsWith('/admin')) nav('/admin')
                else nav('/')
                return
              }
            } catch (e) {}
            nav(-1)
          }}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-glow hover:scale-105 transition-transform text-base flex items-center gap-2"
          style={{ minWidth: 80 }}
        >
          <span className="text-lg">←</span> <span>Back</span>
        </button>
      )}
      <nav className="flex items-center gap-4 text-base">
        <Link to="/profile" className="px-4 py-2 rounded-full bg-white border border-primary text-primary font-bold shadow hover:bg-primary hover:text-white transition">Profile</Link>
        <Link to="/settings" className="px-4 py-2 rounded-full bg-white border border-secondary text-secondary font-bold shadow hover:bg-secondary hover:text-white transition">Settings</Link>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold shadow-glow hover:scale-105 transition-transform"
        >Logout</button>
      </nav>
    </header>
  )
}