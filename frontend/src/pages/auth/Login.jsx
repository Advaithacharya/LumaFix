import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import { useToast } from '../../components/toast/ToastProvider'

export default function Login(){
  const navigate = useNavigate()
  const { toast } = useToast()
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      const { token, user } = data
      localStorage.setItem('token', token)
      localStorage.setItem('role', user?.role || '')
      // Set header for current page load as well
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      toast(`Logged in as ${user?.role}`)
      // Route by role
      if (user?.role === 'admin') navigate('/admin')
      else if (user?.role === 'it') navigate('/it')
      else navigate('/reporter')
    } catch (err) {
      setError('Invalid credentials or server error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated SVG background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 600 400" fill="none" className="w-full h-full animate-fade-in">
          <defs>
            <radialGradient id="loginBgGrad" cx="50%" cy="50%" r="60%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          <ellipse cx="300" cy="200" rx="260" ry="110" fill="url(#loginBgGrad)" />
          <ellipse cx="180" cy="120" rx="40" ry="18" fill="#4f46e5" opacity="0.13">
            <animate attributeName="rx" values="40;60;40" dur="3s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="420" cy="320" rx="30" ry="14" fill="#06b6d4" opacity="0.13">
            <animate attributeName="ry" values="14;28;14" dur="2.5s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="120" cy="320" r="12" fill="#4f46e5" opacity="0.18">
            <animate attributeName="r" values="12;20;12" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="500" cy="80" r="10" fill="#06b6d4" opacity="0.18">
            <animate attributeName="r" values="10;18;10" dur="2.8s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
      <div className="glass p-8 rounded-xl w-full max-w-md relative shadow-lg animate-fade-in">
        <button
          onClick={()=>navigate(-1)}
          className="absolute left-4 top-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-glow hover:scale-105 transition-transform text-base flex items-center gap-2"
          style={{ minWidth: 80 }}
        >
          <span className="text-lg">←</span> <span>Back</span>
        </button>
        <h1 className="text-2xl font-bold mb-4 mt-8">Login</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-3 rounded bg-transparent border border-primary focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Email" />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="w-full p-3 rounded bg-transparent border border-primary focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Password" />
          <button disabled={loading} className="w-full px-4 py-3 rounded bg-primary btn-glow">{loading? 'Signing in…' : 'Sign in'}</button>
        </form>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
        <div className="mt-4 text-sm text-gray-400">
          <Link to="/forgot">Forgot password?</Link>
        </div>
      </div>
    </div>
  )
}
