import { GitBranch, Play, Square, RefreshCw, Plus, Clock } from 'lucide-react'
import Topbar from '../components/Topbar'
import { Badge, ProgressBar, SectionHeader, Card, Button } from '../components/UI'
import { workflowData } from '../data/mock'

const steps = ['INIT', 'FETCH', 'PROCESS', 'VALIDATE', 'DEPLOY', 'DONE']

export default function Workflows() {
  return (
    <div>
      <Topbar title="WORKFLOWS" subtitle="ORCHESTRATE · EXECUTE · MONITOR" />
      <div className="p-6 space-y-6">

        {/* Pipeline Visualizer */}
        <Card className="p-5">
          <SectionHeader title="PIPELINE STAGES" subtitle="WF-001 · DATA INGESTION PIPELINE" />
          <div className="flex items-center gap-0 overflow-x-auto pb-2">
            {steps.map((step, i) => {
              const done = i < 4
              const active = i === 3
              return (
                <div key={step} className="flex items-center">
                  <div className="flex flex-col items-center gap-2 min-w-[80px]">
                    <div className="w-10 h-10 clip-corner flex items-center justify-center text-xs font-mono transition-all duration-300"
                      style={{
                        background: active ? 'var(--apex-primary-dim)' : done ? 'var(--apex-intel-dim)' : 'var(--apex-surface-3)',
                        border: `1px solid ${active ? 'var(--apex-primary)' : done ? 'var(--apex-intel)' : 'var(--apex-border)'}`,
                        color: active ? 'var(--apex-primary)' : done ? 'var(--apex-intel)' : 'var(--apex-text-muted)',
                        boxShadow: active ? '0 0 12px var(--apex-primary-glow)' : done ? '0 0 8px var(--apex-intel-glow)' : 'none',
                      }}>
                      {i + 1}
                    </div>
                    <span className="font-mono text-center" style={{ color: active ? 'var(--apex-primary)' : done ? 'var(--apex-intel)' : 'var(--apex-text-muted)', fontSize: '9px' }}>{step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="h-px w-8 flex-shrink-0 mx-1"
                      style={{ background: i < 3 ? 'var(--apex-intel)' : 'var(--apex-border)', boxShadow: i < 3 ? '0 0 4px var(--apex-intel-glow)' : 'none' }} />
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        {/* Workflow List */}
        <div>
          <SectionHeader title="ALL WORKFLOWS"
            action={<Button variant="primary" size="sm" icon={Plus}>NEW WORKFLOW</Button>} />
          <div className="space-y-3">
            {workflowData.map((wf, i) => (
              <div key={wf.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <Card className="p-4">
                  <div className="flex items-center gap-4">
                    {/* ID */}
                    <div className="font-mono text-xs flex-shrink-0 w-16"
                      style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{wf.id}</div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-medium truncate" style={{ color: 'var(--apex-text-primary)' }}>{wf.name}</span>
                        <Badge status={wf.status} />
                      </div>
                      <div className="flex items-center gap-4">
                        <ProgressBar value={wf.progress}
                          color={wf.status === 'failed' ? 'danger' : wf.status === 'completed' ? 'success' : 'intel'} />
                        <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{wf.progress}%</span>
                      </div>
                    </div>

                    {/* Agent */}
                    <div className="hidden md:block flex-shrink-0 text-right">
                      <div className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>AGENT</div>
                      <div className="font-mono text-xs" style={{ color: 'var(--apex-primary)', fontSize: '11px' }}>{wf.agent}</div>
                    </div>

                    {/* ETA */}
                    <div className="hidden md:flex items-center gap-1 flex-shrink-0">
                      <Clock size={11} style={{ color: 'var(--apex-text-muted)' }} />
                      <span className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{wf.eta}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-1 flex-shrink-0">
                      <button className="p-1.5 rounded transition-colors"
                        style={{ background: 'var(--apex-primary-dim)', color: 'var(--apex-primary)', border: '1px solid var(--apex-primary)30' }}>
                        <Play size={11} />
                      </button>
                      <button className="p-1.5 rounded transition-colors"
                        style={{ background: 'var(--apex-surface-3)', color: 'var(--apex-text-muted)', border: '1px solid var(--apex-border)' }}>
                        <Square size={11} />
                      </button>
                      <button className="p-1.5 rounded transition-colors"
                        style={{ background: 'var(--apex-surface-3)', color: 'var(--apex-text-muted)', border: '1px solid var(--apex-border)' }}>
                        <RefreshCw size={11} />
                      </button>
                    </div>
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
