import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex flex-col">
      <header className="w-full px-6 py-4 flex items-center bg-white/80 shadow-md backdrop-blur-lg">
        <div className="font-extrabold text-2xl text-primary tracking-wide animate-pulse">LumaFix</div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="relative w-full max-w-3xl text-center">
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <ellipse cx="300" cy="200" rx="280" ry="120" fill="#e0e7ff" />
              <ellipse cx="300" cy="200" rx="180" ry="80" fill="#bae6fd" />
              <ellipse cx="300" cy="200" rx="80" ry="40" fill="#f8fafc" />
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="50" stroke="#4f46e5" strokeWidth="8" strokeDasharray="40 40" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-primary mb-6 drop-shadow-lg animate-fade-in">Resolve Campus IT Issues Instantly</h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in delay-100">Empowering students and staff to report, track, and resolve IT problems with ease. Fast, transparent, and collaborative issue resolution for every device.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-fade-in delay-200">
            <Link to="/login" className="px-8 py-3 rounded-full bg-primary text-white font-bold shadow-glow hover:scale-105 transition-transform">Login</Link>
            <Link to="/reporter" className="px-8 py-3 rounded-full bg-secondary text-white font-bold shadow-glow hover:scale-105 transition-transform">Report an Issue</Link>
          </div>
        </div>

        <div className="mt-16 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{
            icon: '🛠️',
            title: 'Instant Reporting',
            desc: 'Report IT issues in seconds from any device. Attach photos and details for faster resolution.'
          },{
            icon: '⚡',
            title: 'Real-Time Updates',
            desc: 'Track progress and get notified as your issue is resolved. Stay in the loop at every step.'
          },{
            icon: '🤝',
            title: 'Collaborative Support',
            desc: 'Admins and IT work together to resolve problems quickly and transparently.'
          }].map((f, i) => (
            <div key={f.title} className="glass rounded-2xl p-8 flex flex-col items-center shadow-lg hover:scale-105 transition-transform animate-fade-in delay-300">
              <div className="text-5xl mb-4 animate-bounce">{f.icon}</div>
              <div className="text-xl font-bold text-primary mb-2">{f.title}</div>
              <div className="text-gray-700 text-base">{f.desc}</div>
            </div>
          ))}
        </div>
      </main>

      <footer className="w-full py-6 text-center text-gray-400 text-sm bg-white/80 mt-auto shadow-inner">
        &copy; {new Date().getFullYear()} LumaFix &mdash; Making IT support effortless.
      </footer>
    </div>
  );
}
