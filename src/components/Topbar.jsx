import { Bell, Search, User, Activity } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Topbar({ title, subtitle }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b"
      style={{ background: 'var(--apex-surface-1)', borderColor: 'var(--apex-border)', position: 'sticky', top: 0, zIndex: 40 }}>

      <div>
        <h1 className="font-display font-600 tracking-wider"
          style={{ color: 'var(--apex-text-primary)', fontSize: '18px', letterSpacing: '0.08em', fontFamily: 'Rajdhani, sans-serif' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Live clock */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded"
          style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)' }}>
          <Activity size={12} style={{ color: 'var(--apex-intel)' }} />
          <span className="font-mono text-xs" style={{ color: 'var(--apex-intel)', fontSize: '11px' }}>
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </span>
        </div>

        {/* Search */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded transition-all duration-200 hover:border-opacity-50"
          style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)', color: 'var(--apex-text-muted)' }}>
          <Search size={14} />
          <span className="hidden md:block font-mono text-xs" style={{ fontSize: '11px' }}>⌘K</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded transition-colors"
          style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)' }}>
          <Bell size={14} style={{ color: 'var(--apex-text-muted)' }} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full animate-pulse-glow"
            style={{ background: 'var(--apex-primary)' }} />
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded transition-all duration-200"
          style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)' }}>
          <div className="w-6 h-6 rounded flex items-center justify-center"
            style={{ background: 'var(--apex-primary-dim)', border: '1px solid var(--apex-primary)' }}>
            <User size={12} style={{ color: 'var(--apex-primary)' }} />
          </div>
          <span className="hidden md:block font-mono text-xs" style={{ color: 'var(--apex-text-secondary)', fontSize: '11px' }}>OPERATOR</span>
        </button>
      </div>
    </header>
  )
}
