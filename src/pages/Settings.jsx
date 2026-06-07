import { Settings as SettingsIcon, User, Bell, Shield, Cpu, Key, Save } from 'lucide-react'
import Topbar from '../components/Topbar'
import { Card, SectionHeader, Button } from '../components/UI'
import { useState } from 'react'

function Toggle({ defaultOn = false }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <button onClick={() => setOn(!on)}
      className="w-10 h-5 rounded-full transition-all duration-300 relative flex-shrink-0"
      style={{ background: on ? 'var(--apex-primary)' : 'var(--apex-surface-4)', boxShadow: on ? '0 0 8px var(--apex-primary-glow)' : 'none' }}>
      <span className="absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300"
        style={{ background: '#fff', left: on ? '22px' : '2px' }} />
    </button>
  )
}

function SettingRow({ label, desc, children }) {
  return (
    <div className="flex items-center justify-between py-4 border-b" style={{ borderColor: 'var(--apex-border)' }}>
      <div>
        <div className="text-sm font-medium" style={{ color: 'var(--apex-text-primary)' }}>{label}</div>
        {desc && <div className="font-mono text-xs mt-0.5" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{desc}</div>}
      </div>
      {children}
    </div>
  )
}

export default function Settings() {
  return (
    <div>
      <Topbar title="SETTINGS" subtitle="SYSTEM CONFIGURATION · OPERATOR PREFERENCES" />
      <div className="p-6 space-y-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile */}
          <Card className="p-5">
            <SectionHeader title="OPERATOR PROFILE" subtitle="IDENTITY · ACCESS LEVEL" />
            <div className="flex items-center gap-4 mb-5 pb-5 border-b" style={{ borderColor: 'var(--apex-border)' }}>
              <div className="w-14 h-14 clip-corner flex items-center justify-center"
                style={{ background: 'var(--apex-primary-dim)', border: '2px solid var(--apex-primary)', boxShadow: '0 0 16px var(--apex-primary-glow)' }}>
                <User size={24} style={{ color: 'var(--apex-primary)' }} />
              </div>
              <div>
                <div className="font-display font-600" style={{ color: 'var(--apex-text-primary)', fontFamily: 'Rajdhani, sans-serif', fontSize: '18px' }}>OPERATOR</div>
                <div className="font-mono text-xs" style={{ color: 'var(--apex-primary)', fontSize: '10px' }}>ADMIN · LEVEL 5 CLEARANCE</div>
              </div>
            </div>
            <div className="space-y-3">
              {['Display Name', 'Email', 'Organization'].map((f, i) => (
                <div key={f}>
                  <label className="font-mono text-xs block mb-1.5" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{f.toUpperCase()}</label>
                  <input className="w-full px-3 py-2 rounded text-sm outline-none transition-colors font-mono"
                    defaultValue={['Operator', 'operator@apex.ai', 'APEX Systems'][i]}
                    style={{ background: 'var(--apex-surface-3)', border: '1px solid var(--apex-border)', color: 'var(--apex-text-primary)', fontSize: '12px' }}
                    onFocus={e => e.target.style.borderColor = 'var(--apex-primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--apex-border)'} />
                </div>
              ))}
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-5">
            <SectionHeader title="NOTIFICATIONS" subtitle="ALERT CONFIGURATION" />
            <div>
              <SettingRow label="Agent Alerts" desc="Notify on agent state changes"><Toggle defaultOn /></SettingRow>
              <SettingRow label="Workflow Failures" desc="Immediate alerts on failed runs"><Toggle defaultOn /></SettingRow>
              <SettingRow label="Security Events" desc="Threat detection notifications"><Toggle defaultOn /></SettingRow>
              <SettingRow label="System Reports" desc="Daily performance digest"><Toggle /></SettingRow>
              <SettingRow label="Maintenance Windows" desc="Scheduled downtime alerts"><Toggle defaultOn /></SettingRow>
            </div>
          </Card>

          {/* System */}
          <Card className="p-5">
            <SectionHeader title="SYSTEM BEHAVIOR" subtitle="RUNTIME CONFIGURATION" />
            <div>
              <SettingRow label="Auto-restart Agents" desc="Restart on unexpected failures"><Toggle defaultOn /></SettingRow>
              <SettingRow label="Debug Mode" desc="Verbose logging output"><Toggle /></SettingRow>
              <SettingRow label="Dark Mode" desc="APEX dark command interface"><Toggle defaultOn /></SettingRow>
              <SettingRow label="Real-time Updates" desc="Live telemetry streaming"><Toggle defaultOn /></SettingRow>
            </div>
          </Card>

          {/* API Keys */}
          <Card className="p-5">
            <SectionHeader title="API ACCESS" subtitle="KEYS · TOKENS · WEBHOOKS" />
            <div className="space-y-3">
              {['APEX_API_KEY', 'WEBHOOK_SECRET', 'MESH_TOKEN'].map(k => (
                <div key={k}>
                  <label className="font-mono text-xs block mb-1.5" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{k}</label>
                  <div className="flex gap-2">
                    <input type="password" className="flex-1 px-3 py-2 rounded text-sm outline-none font-mono"
                      defaultValue="••••••••••••••••••••••••••••••"
                      style={{ background: 'var(--apex-surface-3)', border: '1px solid var(--apex-border)', color: 'var(--apex-text-muted)', fontSize: '12px' }} />
                    <button className="px-3 py-2 rounded text-xs font-mono transition-colors"
                      style={{ background: 'var(--apex-primary-dim)', color: 'var(--apex-primary)', border: '1px solid var(--apex-primary)30' }}>
                      <Key size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex justify-end">
          <Button variant="primary" size="lg" icon={Save}>SAVE CONFIGURATION</Button>
        </div>
      </div>
    </div>
  )
}
