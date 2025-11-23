import React from 'react'

export default function GlowButton({children, className = '', ...props}){
  return (
    <button {...props} className={`px-4 py-2 rounded bg-primary text-white shadow-glow hover:opacity-90 transition ${className}`}>
      {children}
    </button>
  )
}
