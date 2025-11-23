import React from 'react'
import { api } from '../../lib/api'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [users, setUsers] = React.useState([])
  const [reports, setReports] = React.useState([])
  const [stats, setStats] = React.useState(null)

  React.useEffect(()=>{
    let mounted = true
    async function load(){
      try {
        const [u, r, s] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/reports'),
          api.get('/admin/stats'),
        ])
        if (!mounted) return
        setUsers(u.data)
        setReports(r.data)
        setStats(s.data)
      } catch (e) {}
    }
    load()
    return ()=>{ mounted = false }
  },[])

  const [newName, setNewName] = React.useState('')
  const [newEmail, setNewEmail] = React.useState('')
  const [newPassword, setNewPassword] = React.useState('')

  async function addIt(e){
    e.preventDefault()
    try {
      await api.post('/admin/users', { name: newName, email: newEmail, password: newPassword });
      setNewName(''); setNewEmail(''); setNewPassword('');
      const { data } = await api.get('/admin/users'); setUsers(data)
    } catch {}
  }
  async function delUser(id){
    try { await api.delete(`/admin/users/${id}`); const { data } = await api.get('/admin/users'); setUsers(data) } catch {}
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-4 md:p-8 animate-fade-in">
      <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg animate-fade-in">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass p-6 rounded-2xl shadow-lg flex flex-col animate-fade-in delay-100">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">🛠️</span> IT Management
          </div>
          <form className="grid gap-4 mb-4" style={{gridTemplateColumns:'1fr'}} onSubmit={addIt}>
            <input value={newName} onChange={e=>setNewName(e.target.value)} className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Name" />
            <input value={newEmail} onChange={e=>setNewEmail(e.target.value)} className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Email" />
            <input value={newPassword} onChange={e=>setNewPassword(e.target.value)} type="password" className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Password (optional)" />
            <button className="px-4 py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform w-full">Add IT</button>
          </form>
          <ul className="text-base space-y-2 max-h-64 overflow-auto">
            {users.filter(u=>u.role==='it').map(u=> (
              <li key={u._id} className="flex justify-between items-center bg-white/60 rounded-lg px-3 py-2 shadow-sm hover:scale-105 transition-transform">
                <span>{u.name} — {u.email} <span className="text-secondary">(IT)</span></span>
                <button onClick={()=>delUser(u._id)} className="text-xs text-red-400 font-bold">Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-6 rounded-2xl shadow-lg flex flex-col animate-fade-in delay-200">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">📋</span> All Reports
          </div>
          <ul className="text-base space-y-3 max-h-64 overflow-auto">
            {reports.map(r=> (
              <li key={r._id} className="flex flex-col gap-2 bg-white/60 rounded-lg px-3 py-2 shadow-sm hover:scale-105 transition-transform">
                <div className="flex items-center justify-between">
                  <Link className="text-primary font-bold" to={`/reports/${r._id}`}>{r.building} / {r.room}</Link>
                  <span className="text-secondary">[{r.status}]</span>
                </div>
                {r.itAssignedId && (
                  <div className="text-xs text-gray-600 flex items-center gap-1">
                    <span className="font-semibold">Assigned to:</span>
                    <span>{r.itAssignedId.name || 'IT Personnel'}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-6 rounded-2xl shadow-lg flex flex-col items-center animate-fade-in delay-300">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">📊</span> Stats
          </div>
          {stats ? (
            <ul className="text-base space-y-2">
              <li><span className="font-bold">Total:</span> {stats.total}</li>
              <li><span className="font-bold">Open:</span> {stats.open}</li>
              <li><span className="font-bold">In Progress:</span> {stats.inProgress}</li>
              <li><span className="font-bold">Resolved:</span> {stats.resolved}</li>
              <li><span className="font-bold">Closed:</span> {stats.closed}</li>
            </ul>
          ) : <div className="text-base text-gray-400">Loading…</div>}
        </div>
      </div>
    </div>
  )
}
