import { useCallback, useEffect, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import { ToastContext } from '../context/toastContext'

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const dismissToast = useCallback(() => {
    window.clearTimeout(timer.current)
    setToast(null)
  }, [])

  const showToast = useCallback((message, type = 'success') => {
    window.clearTimeout(timer.current)
    setToast({ message, type })
    timer.current = window.setTimeout(() => setToast(null), 4200)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return <ToastContext.Provider value={{ showToast, dismissToast }}>
    {children}
    {toast && <div
      className={`fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] items-center gap-2 rounded-lg border px-3 py-2 text-sm shadow-xl sm:w-auto sm:max-w-[26rem] ${toast.type === 'error' ? 'border-red-200 bg-red-50 text-red-900' : 'border-emerald-100 bg-white text-emerald-900'}`}
      role={toast.type === 'error' ? 'alert' : 'status'}
    >
      {toast.type === 'error' ? <AlertCircle className="shrink-0 text-red-600" size={17} /> : <CheckCircle2 className="shrink-0 text-emerald-600" size={17} />}
      <span>{toast.message}</span>
      <button className="grid h-7 w-7 shrink-0 place-items-center rounded text-slate-400 hover:bg-slate-100" aria-label="Dismiss notification" onClick={dismissToast}><X size={15} /></button>
    </div>}
  </ToastContext.Provider>
}
