import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Bot, GitBranch, BarChart3, Settings, Shield, Zap, Terminal } from 'lucide-react'

const nav = [
  { to: '/', icon: LayoutDashboard, label: 'Overview' },
  { to: '/agents', icon: Bot, label: 'Agents' },
  { to: '/workflows', icon: GitBranch, label: 'Workflows' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/terminal', icon: Terminal, label: 'Terminal' },
  { to: '/security', icon: Shield, label: 'Security' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside style={{ background: 'var(--apex-surface-1)', borderRight: '1px solid var(--apex-border)' }}
      className="fixed left-0 top-0 h-full w-16 lg:w-56 flex flex-col z-50 transition-all duration-300">

      {/* Logo */}
      <div className="flex items-center gap-3 px-3 lg:px-4 py-5 border-b" style={{ borderColor: 'var(--apex-border)' }}>
        <div className="w-8 h-8 flex-shrink-0 clip-corner flex items-center justify-center"
          style={{ background: 'var(--apex-primary)', boxShadow: '0 0 16px var(--apex-primary-glow)' }}>
          <Zap size={14} color="#000" strokeWidth={3} />
        </div>
        <div className="hidden lg:block">
          <div className="font-display font-700 text-sm tracking-widest" style={{ color: 'var(--apex-text-primary)', letterSpacing: '0.15em' }}>APEX</div>
          <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>COMMAND v2.4</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-2 lg:px-3 py-2.5 rounded transition-all duration-200 group relative ${isActive ? 'active-nav' : ''}`
            }
            style={({ isActive }) => ({
              background: isActive ? 'var(--apex-primary-dim)' : 'transparent',
              color: isActive ? 'var(--apex-primary)' : 'var(--apex-text-muted)',
              borderLeft: isActive ? '2px solid var(--apex-primary)' : '2px solid transparent',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={16} style={{ color: isActive ? 'var(--apex-primary)' : 'var(--apex-text-muted)', flexShrink: 0 }}
                  className="group-hover:opacity-100 transition-opacity" />
                <span className="hidden lg:block text-xs font-medium tracking-wider uppercase"
                  style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em' }}>
                  {label}
                </span>
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-4 rounded-l"
                    style={{ background: 'var(--apex-primary)', boxShadow: '0 0 8px var(--apex-primary-glow)' }} />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* System status */}
      <div className="px-3 py-4 border-t hidden lg:block" style={{ borderColor: 'var(--apex-border)' }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: 'var(--apex-success)' }} />
          <span className="font-mono text-xs" style={{ color: 'var(--apex-success)', fontSize: '10px' }}>ALL SYSTEMS NOMINAL</span>
        </div>
        <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>SYS:0x4F2A · BUILD:240607</div>
      </div>
    </aside>
  )
}
