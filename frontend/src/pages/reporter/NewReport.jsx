import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import { useToast } from '../../components/toast/ToastProvider'

export default function NewReport(){
  const [photos, setPhotos] = useState([])
  const [building, setBuilding] = useState('')
  const [department, setDepartment] = useState('')
  const [room, setRoom] = useState('')
  const [pcNo, setPcNo] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [itAssignedId, setItAssignedId] = useState('')
  const [itPersonnel, setItPersonnel] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    async function fetchITPersonnel() {
      try {
        const { data } = await api.get('/reports/it-personnel')
        setItPersonnel(data)
      } catch (e) {
        console.error('Failed to fetch IT personnel', e)
      }
    }
    fetchITPersonnel()
  }, [])

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    
    if (!itAssignedId) {
      setError('Please select an IT personnel to assign this report')
      return
    }
    
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('building', building)
      fd.append('department', department)
      fd.append('room', room)
      fd.append('pcNo', pcNo)
      fd.append('description', description)
      fd.append('priority', priority)
      fd.append('itAssignedId', itAssignedId)
      photos.slice(0,5).forEach(p => fd.append('photos', p))
      const { data } = await api.post('/reports', fd)
      toast('Report submitted and assigned successfully')
      // Navigate to the report view and pass the created report in location state
      navigate(`/reports/${data._id}`, { state: { report: data } })
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to submit report')
    } finally { setLoading(false) }
  }

  const selectedIT = itPersonnel.find(it => it._id === itAssignedId)

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-2 sm:p-4 md:p-8 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg animate-fade-in">Submit Report</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Report Form */}
          <form className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 bg-white/80 p-4 md:p-6 rounded-2xl shadow-lg animate-fade-in" onSubmit={onSubmit}>
            <input value={building} onChange={e=>setBuilding(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full" placeholder="Building" required/>
            <input value={department} onChange={e=>setDepartment(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full" placeholder="Department" required/>
            <input value={room} onChange={e=>setRoom(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full" placeholder="Room" required/>
            <input value={pcNo} onChange={e=>setPcNo(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary w-full" placeholder="PC No (optional)"/>
            <textarea value={description} onChange={e=>setDescription(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white focus:ring-2 focus:ring-primary md:col-span-2 w-full" rows={4} placeholder="Description" required/>
            
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-2 md:gap-4 items-start sm:items-center">
              <label className="font-bold text-primary">Priority:</label>
              <select value={priority} onChange={e=>setPriority(e.target.value)} className="p-2 md:p-3 rounded border border-primary bg-white">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="font-bold text-primary">Assign to IT Personnel: *</label>
              <select 
                value={itAssignedId} 
                onChange={e=>setItAssignedId(e.target.value)} 
                className="p-3 rounded border border-primary bg-white focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">-- Select IT Personnel --</option>
                {itPersonnel.map(it => (
                  <option key={it._id} value={it._id}>
                    {it.name} {it.profession ? `(${it.profession})` : ''} {it.zone ? `- Zone: ${it.zone}` : ''}
                  </option>
                ))}
              </select>
            </div>

            <input type="file" multiple className="md:col-span-2" onChange={(e)=>setPhotos([...e.target.files])}/>
            <button disabled={loading} className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform md:col-span-2 disabled:opacity-50 disabled:cursor-not-allowed">{loading? 'Submitting…' : 'Submit Report'}</button>
            {error && <p className="text-red-500 text-base md:col-span-2 font-semibold">{error}</p>}
          </form>

          {/* Selected IT Details Card */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in sticky top-8">
              <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <span>👤</span> Selected IT Personnel
              </h2>
              {selectedIT ? (
                <div className="space-y-3">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border-2 border-primary/20">
                    <h3 className="font-bold text-lg text-primary mb-2">{selectedIT.name}</h3>
                    <div className="space-y-2 text-sm">
                      {selectedIT.email && (
                        <p className="flex items-center gap-2">
                          <span className="font-semibold">📧</span>
                          <a href={`mailto:${selectedIT.email}`} className="text-blue-600 hover:underline">{selectedIT.email}</a>
                        </p>
                      )}
                      {selectedIT.phone && (
                        <p className="flex items-center gap-2">
                          <span className="font-semibold">📱</span>
                          <a href={`tel:${selectedIT.phone}`} className="text-blue-600 hover:underline">{selectedIT.phone}</a>
                        </p>
                      )}
                      {selectedIT.profession && (
                        <p className="flex items-center gap-2">
                          <span className="font-semibold">💼</span>
                          <span>{selectedIT.profession}</span>
                        </p>
                      )}
                      {selectedIT.zone && (
                        <p className="flex items-center gap-2">
                          <span className="font-semibold">📍</span>
                          <span>Zone: {selectedIT.zone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">Select an IT personnel to see their details</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
