import React from 'react'
import TopBar from '../components/TopBar'
import { api } from '../lib/api'
import { useToast } from '../components/toast/ToastProvider'

export default function Profile(){
  const [name, setName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [role, setRole] = React.useState('')
  const [profilePhoto, setProfilePhoto] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [photoFile, setPhotoFile] = React.useState(null)
  const { toast } = useToast()

  React.useEffect(()=>{
    async function load(){
      try {
        const { data } = await api.get('/auth/me');
        setName(data.name||'');
        setPhone(data.phone||'');
        setRole(data.role||'');
        setProfilePhoto(data.profilePhoto||'');
      } catch {}
    }
    load()
  },[])

  async function uploadPhoto(){
    if (!photoFile) return
    const formData = new FormData()
    formData.append('photo', photoFile)
    try {
      const { data } = await api.post('/uploads/profile-photo', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setProfilePhoto(data.url)
      toast('Profile photo updated')
    } catch (e) {
      toast(e.response?.data?.error || 'Failed to upload photo')
    }
  }

  async function save(e){
    e.preventDefault()
    try {
      await api.patch('/auth/me', { name, phone, password: password||undefined })
      setPassword('')
      toast('Profile updated')
    } catch { toast('Failed to update profile') }
  }

  return (
    <>
      <TopBar />
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-2 sm:p-4 md:p-8 animate-fade-in">
        <div className="max-w-xl mx-auto">
          <h1 className="text-4xl font-extrabold text-primary mb-8 text-center drop-shadow-lg animate-fade-in">Profile</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 bg-white/80 p-4 md:p-6 rounded-2xl shadow-lg animate-fade-in">
            <div>
              <label className="block font-bold text-primary mb-1">Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white w-full"/>
            </div>
            <div>
              <label className="block font-bold text-primary mb-1">Phone</label>
              <input value={phone} onChange={e=>setPhone(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white w-full"/>
            </div>
            {profilePhoto && (
              <div className="md:col-span-2">
                <label className="block font-bold text-primary mb-1">Current Profile Photo</label>
                <img src={profilePhoto} alt="Profile" className="w-24 h-24 rounded-full object-cover"/>
              </div>
            )}
          </div>
          {role === 'it' && (
            <div className="mt-8 bg-white/80 p-4 md:p-6 rounded-2xl shadow-lg animate-fade-in">
              <label className="block font-bold text-primary mb-1">Upload Profile Photo</label>
              <input type="file" accept="image/*" onChange={e=>setPhotoFile(e.target.files[0])} className="mb-4"/>
              <button type="button" onClick={uploadPhoto} className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform">Upload Photo</button>
            </div>
          )}
          <form className="mt-8 grid grid-cols-1 gap-4" onSubmit={save}>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="p-3 md:p-4 rounded border border-primary bg-white w-full" placeholder="New Password (optional)"/>
            <button className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform w-full">Save</button>
          </form>
        </div>
      </div>
    </>
  )
}
