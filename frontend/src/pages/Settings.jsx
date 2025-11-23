import React from 'react'
import TopBar from '../components/TopBar'

export default function Settings(){
  return (
    <div>
      <TopBar />
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-2 sm:p-4 md:p-8 animate-fade-in">
          <div className="max-w-xl mx-auto">
            <div className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-6 rounded-2xl shadow-lg animate-pulse text-center text-white font-bold text-xl">
              Further features coming soon
            </div>
          </div>
        </div>
    </div>
  )
}
