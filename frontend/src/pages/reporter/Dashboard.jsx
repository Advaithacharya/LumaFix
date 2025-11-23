import React from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { getSocket } from '../../lib/socket'
import { useToast } from '../../components/toast/ToastProvider'

export default function Dashboard(){
  const [reports, setReports] = React.useState([])
  const [itPersonnel, setItPersonnel] = React.useState([])
  const { toast } = useToast()

  React.useEffect(()=>{
    let mounted = true
    async function load(){
      try {
        const { data } = await api.get('/reports')
        if (mounted) setReports(data)
      } catch (error) {
        console.error('Failed to load reports:', error)
      }
    }
    async function loadITPersonnel(){
      try {
        const { data } = await api.get('/reports/it-personnel')
        if (mounted) setItPersonnel(data)
      } catch {}
    }
    load()
    loadITPersonnel()
    const s = getSocket()
    function onNew(e){ load() }
    function onUpdate(e){ load() }
    s.on('new_report', onNew)
    s.on('update_report', onUpdate)
    return ()=>{ mounted=false; s.off('new_report', onNew); s.off('update_report', onUpdate) }
  },[])

  async function callIT(reportId){
    try {
      const { data } = await api.post(`/reports/${reportId}/call-it`)
      toast(`Call initiated to IT (SID: ${data.sid})`)
    } catch (error) {
      console.error('Failed to call IT:', error)
      toast('Failed to call IT')
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-4 md:p-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-4xl font-extrabold text-primary drop-shadow-lg animate-fade-in">Reporter Dashboard</h1>
        <Link className="px-6 py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform text-lg" to="/reporter/new">+ New Report</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Reports Section */}
        <div className="glass p-6 rounded-2xl shadow-lg animate-fade-in">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">📄</span> My Reports
          </div>
          <ul className="text-base space-y-2 max-h-96 overflow-auto">
            {reports.length > 0 ? (
              reports.map(r => (
                <li key={r._id} className="flex justify-between items-center bg-white/60 rounded-lg px-3 py-2 shadow-sm hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2">
                    <Link className="text-primary font-bold" to={`/reports/${r._id}`}>{r.building} / {r.room}</Link>
                    {r.itAssignedId && <button onClick={() => callIT(r._id)} className="px-2 py-1 rounded bg-green-500 text-white text-xs hover:bg-green-600">Call IT</button>}
                  </div>
                  <span className="text-secondary">[{r.status}]</span>
                </li>
              ))
            ) : (
              <li className="text-gray-500 text-center py-4">No reports yet. Create your first report!</li>
            )}
          </ul>
        </div>

        {/* IT Contact Directory Section */}
        <div className="glass p-6 rounded-2xl shadow-lg animate-fade-in">
          <div className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
            <span className="animate-bounce">👥</span> IT Contact Directory
          </div>
          <div className="space-y-3 max-h-96 overflow-auto">
            {itPersonnel.length > 0 ? (
              itPersonnel.map(it => (
                <div 
                  key={it._id} 
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-102 border-2 border-primary/20"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg text-primary">{it.name}</h3>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">IT</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    {it.email && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">📧</span>
                        <a 
                          href={`mailto:${it.email}`} 
                          className="text-blue-600 hover:underline truncate"
                          title={it.email}
                        >
                          {it.email}
                        </a>
                      </div>
                    )}
                    {it.phone && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">📱</span>
                        <a 
                          href={`tel:${it.phone}`} 
                          className="text-blue-600 hover:underline"
                        >
                          {it.phone}
                        </a>
                      </div>
                    )}
                    {it.profession && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">💼</span>
                        <span className="text-gray-700">{it.profession}</span>
                      </div>
                    )}
                    {it.zone && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">📍</span>
                        <span className="text-gray-700">Zone: {it.zone}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No IT personnel available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
