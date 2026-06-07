import { Shield, Lock, AlertTriangle, CheckCircle, Eye, Ban } from 'lucide-react'
import Topbar from '../components/Topbar'
import { Card, SectionHeader, Badge, ProgressBar } from '../components/UI'

const threats = [
  { id: 'THR-001', type: 'Intrusion Attempt', source: '192.168.4.21', severity: 'critical', status: 'blocked', time: '2m ago' },
  { id: 'THR-002', type: 'Port Scan', source: '10.0.0.88', severity: 'medium', status: 'blocked', time: '14m ago' },
  { id: 'THR-003', type: 'Anomalous Query', source: 'INTERNAL', severity: 'low', status: 'monitoring', time: '31m ago' },
  { id: 'THR-004', type: 'Auth Brute Force', source: '45.33.12.100', severity: 'high', status: 'blocked', time: '1h ago' },
  { id: 'THR-005', type: 'Data Exfil Attempt', source: '172.16.0.5', severity: 'critical', status: 'blocked', time: '2h ago' },
]

const sevColor = { critical: 'var(--apex-danger)', high: 'var(--apex-primary)', medium: 'var(--apex-warning)', low: 'var(--apex-intel)' }

export default function Security() {
  return (
    <div>
      <Topbar title="SECURITY" subtitle="THREAT INTELLIGENCE · REAL-TIME PROTECTION" />
      <div className="p-6 space-y-6">

        {/* Security score */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'THREATS BLOCKED', value: '2,841', color: 'var(--apex-success)', icon: Shield },
            { label: 'ACTIVE ALERTS', value: '1', color: 'var(--apex-warning)', icon: AlertTriangle },
            { label: 'LOCKED VECTORS', value: '14', color: 'var(--apex-intel)', icon: Lock },
            { label: 'SECURITY SCORE', value: '94%', color: 'var(--apex-primary)', icon: CheckCircle },
          ].map(s => (
            <Card key={s.label} className="p-4 flex items-center gap-3">
              <div className="p-2 rounded clip-corner flex-shrink-0"
                style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <div>
                <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{s.label}</div>
                <div className="font-display font-700 mt-0.5" style={{ color: s.color, fontSize: '22px', fontFamily: 'Rajdhani, sans-serif' }}>{s.value}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Threat table */}
        <Card className="p-5">
          <SectionHeader title="THREAT LOG" subtitle="REAL-TIME · SENTINEL-7 MANAGED" />
          <div className="space-y-2">
            {threats.map((t, i) => (
              <div key={t.id} className="flex items-center gap-4 p-3 rounded transition-colors animate-fade-in-up"
                style={{ animationDelay: `${i * 60}ms`, background: 'var(--apex-surface-3)', border: '1px solid var(--apex-border)' }}>
                <span className="font-mono text-xs flex-shrink-0 w-16" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{t.id}</span>
                <div className="flex-1">
                  <div className="text-xs font-medium mb-0.5" style={{ color: 'var(--apex-text-primary)' }}>{t.type}</div>
                  <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>SRC: {t.source}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded"
                    style={{ background: `${sevColor[t.severity]}15`, color: sevColor[t.severity], border: `1px solid ${sevColor[t.severity]}30`, fontSize: '9px', textTransform: 'uppercase' }}>
                    {t.severity}
                  </span>
                  <span className="font-mono text-xs" style={{ color: t.status === 'blocked' ? 'var(--apex-success)' : 'var(--apex-warning)', fontSize: '10px' }}>
                    {t.status === 'blocked' ? <Ban size={12} /> : <Eye size={12} />}
                  </span>
                </div>
                <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{t.time}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Protection layers */}
        <Card className="p-5">
          <SectionHeader title="PROTECTION LAYERS" subtitle="DEFENSE IN DEPTH" />
          <div className="space-y-4">
            {[
              { label: 'NETWORK FIREWALL', value: 100, status: 'active' },
              { label: 'INTRUSION DETECTION', value: 100, status: 'active' },
              { label: 'AGENT SANDBOXING', value: 100, status: 'active' },
              { label: 'DATA ENCRYPTION', value: 100, status: 'active' },
              { label: 'ANOMALY DETECTION', value: 88, status: 'active' },
            ].map(l => (
              <div key={l.label}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-mono text-xs" style={{ color: 'var(--apex-text-secondary)', fontSize: '10px' }}>{l.label}</span>
                  <Badge status={l.status} />
                </div>
                <ProgressBar value={l.value} color="success" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
