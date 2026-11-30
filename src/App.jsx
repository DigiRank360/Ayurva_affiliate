import AffiliatePortal from './pages/AffiliatePortal'
import { ToastProvider } from './components/ToastProvider'

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-stone-50 font-sans text-slate-900 antialiased">
        <AffiliatePortal />
      </div>
    </ToastProvider>
  )
}
