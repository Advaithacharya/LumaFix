import React from 'react'

const ToastCtx = React.createContext({ toast: (msg)=>{} })

export function useToast(){ return React.useContext(ToastCtx) }

export default function ToastProvider({ children }){
  const [items, setItems] = React.useState([])
  function toast(message){
    const id = Math.random().toString(36).slice(2)
    setItems((prev)=> [...prev, { id, message }])
    setTimeout(()=> setItems((prev)=> prev.filter(i=>i.id!==id)), 3000)
  }
  return (
    <ToastCtx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {items.map(i=> (
          <div key={i.id} className="bg-black/70 text-white px-4 py-2 rounded shadow-glow border border-white/10">
            {i.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}