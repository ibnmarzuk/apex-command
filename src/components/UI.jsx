// Stat Card
export function StatCard({ label, value, unit, delta, color = 'primary', icon: Icon }) {
  const colors = {
    primary: 'var(--apex-primary)',
    intel: 'var(--apex-intel)',
    authority: 'var(--apex-authority)',
    success: 'var(--apex-success)',
    danger: 'var(--apex-danger)',
  }
  const glows = {
    primary: 'var(--apex-primary-glow)',
    intel: 'var(--apex-intel-glow)',
    authority: 'var(--apex-authority-glow)',
    success: 'rgba(16,185,129,0.2)',
    danger: 'rgba(239,68,68,0.2)',
  }
  const c = colors[color]
  const g = glows[color]

  return (
    <div className="clip-corner p-px animate-fade-in-up"
      style={{ background: `linear-gradient(135deg, ${c}40, transparent)` }}>
      <div className="clip-corner p-5 h-full"
        style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)' }}>
        <div className="flex items-start justify-between mb-4">
          <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{label}</span>
          {Icon && (
            <div className="p-1.5 rounded" style={{ background: `${c}15`, border: `1px solid ${c}30` }}>
              <Icon size={14} style={{ color: c }} />
            </div>
          )}
        </div>
        <div className="flex items-end gap-2">
          <span className="font-display font-700 leading-none"
            style={{ fontSize: '32px', color: c, textShadow: `0 0 20px ${g}`, fontFamily: 'Rajdhani, sans-serif' }}>
            {value}
          </span>
          <span className="font-mono text-xs mb-1" style={{ color: 'var(--apex-text-muted)' }}>{unit}</span>
        </div>
        {delta && (
          <div className="mt-2 font-mono text-xs" style={{ color: delta > 0 ? 'var(--apex-success)' : 'var(--apex-danger)', fontSize: '10px' }}>
            {delta > 0 ? '▲' : '▼'} {Math.abs(delta)}% vs last period
          </div>
        )}
      </div>
    </div>
  )
}

// Status Badge
export function Badge({ status }) {
  const map = {
    active: { color: 'var(--apex-success)', label: 'ACTIVE', glow: 'rgba(16,185,129,0.3)' },
    busy: { color: 'var(--apex-primary)', label: 'BUSY', glow: 'var(--apex-primary-glow)' },
    idle: { color: 'var(--apex-text-muted)', label: 'IDLE', glow: 'transparent' },
    warning: { color: 'var(--apex-warning)', label: 'WARN', glow: 'rgba(245,158,11,0.3)' },
    running: { color: 'var(--apex-intel)', label: 'RUNNING', glow: 'var(--apex-intel-glow)' },
    completed: { color: 'var(--apex-success)', label: 'DONE', glow: 'rgba(16,185,129,0.3)' },
    queued: { color: 'var(--apex-text-muted)', label: 'QUEUED', glow: 'transparent' },
    failed: { color: 'var(--apex-danger)', label: 'FAILED', glow: 'rgba(239,68,68,0.3)' },
  }
  const s = map[status] || map.idle
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono"
      style={{ background: `${s.color}15`, border: `1px solid ${s.color}40`, color: s.color, fontSize: '10px', letterSpacing: '0.08em' }}>
      <span className="w-1 h-1 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.glow}` }} />
      {s.label}
    </span>
  )
}

// Progress Bar
export function ProgressBar({ value, color = 'primary' }) {
  const colors = {
    primary: 'var(--apex-primary)',
    intel: 'var(--apex-intel)',
    success: 'var(--apex-success)',
    danger: 'var(--apex-danger)',
    warning: 'var(--apex-warning)',
  }
  const c = colors[color] || colors.primary
  return (
    <div className="w-full h-1 rounded-full" style={{ background: 'var(--apex-surface-4)' }}>
      <div className="h-full rounded-full transition-all duration-700"
        style={{ width: `${value}%`, background: c, boxShadow: `0 0 8px ${c}60` }} />
    </div>
  )
}

// Section Header
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-600 tracking-wider"
          style={{ color: 'var(--apex-text-primary)', fontSize: '14px', letterSpacing: '0.1em', fontFamily: 'Rajdhani, sans-serif' }}>
          {title}
        </h2>
        {subtitle && <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{subtitle}</p>}
      </div>
      {action && action}
    </div>
  )
}

// Card wrapper
export function Card({ children, className = '', style = {} }) {
  return (
    <div className={`rounded-lg ${className}`}
      style={{ background: 'var(--apex-surface-2)', border: '1px solid var(--apex-border)', ...style }}>
      {children}
    </div>
  )
}

// Primary Button
export function Button({ children, variant = 'primary', onClick, size = 'md', icon: Icon }) {
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-6 py-3 text-base' }
  const variants = {
    primary: {
      background: 'var(--apex-primary)',
      color: '#000',
      border: 'none',
      boxShadow: '0 0 16px var(--apex-primary-glow)',
    },
    secondary: {
      background: 'var(--apex-intel-dim)',
      color: 'var(--apex-intel)',
      border: '1px solid var(--apex-intel)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--apex-text-secondary)',
      border: '1px solid var(--apex-border)',
    },
  }
  return (
    <button onClick={onClick}
      className={`${sizes[size]} clip-corner-sm font-display font-600 tracking-wider flex items-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95`}
      style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.06em', ...variants[variant] }}>
      {Icon && <Icon size={14} />}
      {children}
    </button>
  )
}

// Event type dot colors
export function EventDot({ type }) {
  const c = {
    success: 'var(--apex-success)',
    info: 'var(--apex-intel)',
    warning: 'var(--apex-warning)',
    danger: 'var(--apex-danger)',
  }
  return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: c[type] || c.info }} />
}
