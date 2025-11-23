import React from 'react'
import { api } from '../../lib/api'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [reports, setReports] = React.useState([])
  const [reporters, setReporters] = React.useState([])
  const [newName, setNewName] = React.useState('')
  const [newEmail, setNewEmail] = React.useState('')
  const [newPassword, setNewPassword] = React.useState('')

  React.useEffect(()=>{
    async function load(){
      try {
        const { data: reportsData } = await api.get('/reports')
        setReports(reportsData)
        const { data: reportersData } = await api.get('/it/reporters')
        setReporters(reportersData)
      } catch (err) {
        console.error('Failed to load dashboard data:', err)
      }
    }
    load()
  },[])

  async function addReporter(e){
    e.preventDefault()
    try {
      await api.post('/it/ai/register-reporters', { reporters: [{ name: newName, email: newEmail, password: newPassword }] })
      setNewName(''); setNewEmail(''); setNewPassword('');
      const { data: reportersData } = await api.get('/it/reporters')
      setReporters(reportersData)
    } catch (err) {
      console.error('Failed to add reporter:', err)
    }
  }

  async function deleteReporter(id){
    if (!confirm('Are you sure you want to deactivate this reporter?')) return
    try {
      await api.delete(`/it/reporters/${id}`)
      const { data: reportersData } = await api.get('/it/reporters')
      setReporters(reportersData)
    } catch (err) {
      console.error('Failed to delete reporter:', err)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-4 md:p-8 animate-fade-in">
      <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg animate-fade-in">IT Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl shadow-lg flex flex-col animate-fade-in delay-100">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">📝</span> Assigned Tickets
          </div>
          <ul className="text-base space-y-2 max-h-64 overflow-auto">
            {reports.filter(r => r.itAssignedId).map(r => (
              <li key={r._id} className="flex justify-between items-center bg-white/60 rounded-lg px-3 py-2 shadow-sm hover:scale-105 transition-transform">
                <Link className="text-primary font-bold" to={`/reports/${r._id}`}>{r.building} / {r.room}</Link>
                <span className="text-secondary">[{r.status}]</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-6 rounded-2xl shadow-lg flex flex-col animate-fade-in delay-200">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">👤</span> Register Reporter
          </div>
          <form className="grid gap-4 mb-4" style={{gridTemplateColumns:'1fr'}} onSubmit={addReporter}>
            <input value={newName} onChange={e=>setNewName(e.target.value)} className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Name" />
            <input value={newEmail} onChange={e=>setNewEmail(e.target.value)} className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Email" />
            <input value={newPassword} onChange={e=>setNewPassword(e.target.value)} type="password" className="p-3 rounded border border-primary w-full bg-white focus:ring-2 focus:ring-primary" placeholder="Password (optional)" />
            <button className="px-4 py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform w-full">Add Reporter</button>
          </form>
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">👥</span> Reporter Users
          </div>
          <ul className="text-base space-y-2 max-h-64 overflow-auto">
            {reporters.map(u => (
              <li key={u._id} className="flex justify-between items-center bg-white/60 rounded-lg px-3 py-2 shadow-sm hover:scale-105 transition-transform">
                <span>{u.name} — {u.email} <span className="text-secondary">(Reporter)</span></span>
                <button onClick={() => deleteReporter(u._id)} className="ml-2 px-2 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600">Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
