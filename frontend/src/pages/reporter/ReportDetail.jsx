import React from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../lib/api'
import { useToast } from '../../components/toast/ToastProvider'
import { apiBase } from '../../lib/env'

export default function ReportDetail(){
  const { id } = useParams()
  const [report, setReport] = React.useState(null)
  const [error, setError] = React.useState('')
  const { toast } = useToast()

  React.useEffect(()=>{
    let mounted = true
    async function load(){
      try { const { data } = await api.get(`/reports/${id}`); if (mounted) setReport(data) } catch { setError('Failed to load report') }
    }
    load()
    return ()=>{ mounted=false }
  },[id])

  async function resolve(){
    try {
      const { data } = await api.post(`/reports/${id}/resolve`)
      setReport(data)
      toast('Report resolved')
    } catch { setError('Failed to resolve') }
  }

  async function callIT(){
    try {
      const { data } = await api.post(`/reports/${id}/call-it`)
      toast(`Call initiated to IT (SID: ${data.sid})`)
    } catch { toast('Failed to call IT') }
  }

  if (!report) return <div className="p-6">{error || 'Loading…'}</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Report #{report._id}</h1>
      <div className="glass p-4 rounded-xl space-y-2">
        <div><b>Location:</b> {report.building} / {report.department} / {report.room}</div>
        <div><b>Status:</b> {report.status} <span className="text-gray-400">({report.priority})</span></div>
        <div><b>Description:</b> {report.description}</div>
        <div>
          <b>Assigned IT:</b> {report.itAssignedId ? (
            <div className="flex items-center gap-2">
              {report.itAssignedId.profilePhoto && <img src={report.itAssignedId.profilePhoto} alt="IT Photo" className="w-8 h-8 rounded-full object-cover"/>}
              {report.itAssignedId.name}
            </div>
          ) : 'Not assigned'}
        </div>
        <div className="flex gap-2 flex-wrap"><b>Photos:</b> {(report.photos||[]).map((p,i)=>{
          const finalUrl = (typeof p === 'string' && p.startsWith('/')) ? `${apiBase().replace(/\/+$/, '')}${p}` : p
          return <img key={i} src={finalUrl} alt="" className="w-24 h-24 object-cover rounded"/>
        })}</div>
        <div>
          <b>History:</b>
          <ul className="text-sm text-gray-300 list-disc ml-6">
            {(report.history||[]).map((h,i)=>(<li key={i}>{h.action} — {h.text}</li>))}
          </ul>
        </div>
        <div className="flex gap-2">
          <button onClick={resolve} className="px-3 py-2 rounded bg-primary btn-glow">Mark Resolved</button>
          {report.itAssignedId && <button onClick={callIT} className="px-3 py-2 rounded bg-green-500 btn-glow">Call IT</button>}
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>
    </div>
  )
}
