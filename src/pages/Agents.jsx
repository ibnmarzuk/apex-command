import { Bot, Play, Pause, RotateCcw, Cpu, CheckCircle, AlertTriangle } from 'lucide-react'
import Topbar from '../components/Topbar'
import { Badge, ProgressBar, SectionHeader, Card, Button } from '../components/UI'
import { agentData } from '../data/mock'

export default function Agents() {
  return (
    <div>
      <Topbar title="AGENT ROSTER" subtitle="MANAGE · MONITOR · DEPLOY" />
      <div className="p-6 space-y-6">

        {/* Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'TOTAL', value: agentData.length, color: 'var(--apex-text-primary)' },
            { label: 'ACTIVE', value: agentData.filter(a => a.status === 'active').length, color: 'var(--apex-success)' },
            { label: 'BUSY', value: agentData.filter(a => a.status === 'busy').length, color: 'var(--apex-primary)' },
            { label: 'WARNING', value: agentData.filter(a => a.status === 'warning').length, color: 'var(--apex-warning)' },
          ].map(s => (
            <Card key={s.label} className="p-4 text-center">
              <div className="font-mono text-xs mb-2" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{s.label}</div>
              <div className="font-display font-700" style={{ fontSize: '36px', color: s.color, fontFamily: 'Rajdhani, sans-serif' }}>{s.value}</div>
            </Card>
          ))}
        </div>

        {/* Agent Grid */}
        <div>
          <SectionHeader title="ALL AGENTS" subtitle="CLICK TO INSPECT · DRAG TO ASSIGN"
            action={<Button variant="primary" size="sm" icon={Bot}>DEPLOY AGENT</Button>} />
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {agentData.map((agent, i) => (
              <div key={agent.id} className="clip-corner p-px animate-fade-in-up"
                style={{ animationDelay: `${i * 80}ms`, background: 'linear-gradient(135deg, var(--apex-border), transparent)' }}>
                <Card className="clip-corner p-5 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 clip-corner flex items-center justify-center"
                        style={{ background: 'var(--apex-primary-dim)', border: '1px solid var(--apex-primary)40' }}>
                        <Bot size={18} style={{ color: 'var(--apex-primary)' }} />
                      </div>
                      <div>
                        <div className="font-mono font-600 text-sm" style={{ color: 'var(--apex-text-primary)' }}>{agent.name}</div>
                        <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{agent.type.toUpperCase()}</div>
                      </div>
                    </div>
                    <Badge status={agent.status} />
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-2 rounded" style={{ background: 'var(--apex-surface-3)' }}>
                      <div className="font-mono text-xs mb-1" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>TASKS RUN</div>
                      <div className="font-display font-600" style={{ color: 'var(--apex-intel)', fontSize: '20px', fontFamily: 'Rajdhani, sans-serif' }}>{agent.tasks}</div>
                    </div>
                    <div className="p-2 rounded" style={{ background: 'var(--apex-surface-3)' }}>
                      <div className="font-mono text-xs mb-1" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>SUCCESS %</div>
                      <div className="font-display font-600" style={{ color: 'var(--apex-success)', fontSize: '20px', fontFamily: 'Rajdhani, sans-serif' }}>{agent.success}</div>
                    </div>
                  </div>

                  {/* Load */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-1.5">
                      <span className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>SYSTEM LOAD</span>
                      <span className="font-mono text-xs" style={{ color: agent.load > 80 ? 'var(--apex-danger)' : 'var(--apex-text-secondary)', fontSize: '10px' }}>{agent.load}%</span>
                    </div>
                    <ProgressBar value={agent.load} color={agent.load > 80 ? 'danger' : agent.load > 60 ? 'primary' : 'intel'} />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3 border-t" style={{ borderColor: 'var(--apex-border)' }}>
                    <button className="flex-1 py-1.5 text-xs font-mono rounded transition-colors flex items-center justify-center gap-1"
                      style={{ background: 'var(--apex-primary-dim)', color: 'var(--apex-primary)', border: '1px solid var(--apex-primary)30' }}>
                      <Play size={10} /> RUN
                    </button>
                    <button className="flex-1 py-1.5 text-xs font-mono rounded transition-colors flex items-center justify-center gap-1"
                      style={{ background: 'var(--apex-surface-3)', color: 'var(--apex-text-muted)', border: '1px solid var(--apex-border)' }}>
                      <Pause size={10} /> PAUSE
                    </button>
                    <button className="p-1.5 rounded transition-colors"
                      style={{ background: 'var(--apex-surface-3)', color: 'var(--apex-text-muted)', border: '1px solid var(--apex-border)' }}>
                      <RotateCcw size={12} />
                    </button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
