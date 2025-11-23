import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Forgot from './pages/auth/Forgot'
import Reset from './pages/auth/Reset'
import AdminDashboard from './pages/admin/Dashboard'
import ItDashboard from './pages/it/Dashboard'
import ReporterDashboard from './pages/reporter/Dashboard'
import NewReport from './pages/reporter/NewReport'
import ReportView from './pages/reporter/ReportView'
import RequireRole from './components/RequireRole'
import TopBar from './components/TopBar'
import Settings from './pages/Settings'
import Profile from './pages/Profile'

export default function App(){
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/reset-password" element={<Reset />} />

        <Route path="/admin" element={<RequireRole roles={['admin']}><><TopBar /><AdminDashboard /></></RequireRole>} />
        <Route path="/it" element={<RequireRole roles={['it','admin']}><><TopBar /><ItDashboard /></></RequireRole>} />
        <Route path="/reporter" element={<RequireRole roles={['reporter','admin','it']}><><TopBar /><ReporterDashboard /></></RequireRole>} />
        <Route path="/reporter/new" element={<RequireRole roles={['reporter']}><><TopBar /><NewReport /></></RequireRole>} />
        <Route path="/reports/:id" element={<RequireRole roles={['reporter','it','admin']}><><TopBar /><ReportView /></></RequireRole>} />
        <Route path="/settings" element={<RequireRole roles={['reporter','it','admin']}><Settings /></RequireRole>} />
        <Route path="/profile" element={<RequireRole roles={['reporter','it','admin']}><Profile /></RequireRole>} />
      </Routes>
    </div>
  )
}
