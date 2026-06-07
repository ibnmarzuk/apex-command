import { LayoutDashboard, Bot, GitBranch, Zap, AlertTriangle, CheckCircle } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import Topbar from '../components/Topbar'
import { StatCard, Badge, ProgressBar, SectionHeader, Card, Button, EventDot } from '../components/UI'
import { agentData, analyticsData, workflowData, recentEvents } from '../data/mock'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="p-3 rounded" style={{ background: 'var(--apex-surface-3)', border: '1px solid var(--apex-border)' }}>
        <p className="font-mono text-xs mb-2" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="font-mono text-xs" style={{ color: p.color, fontSize: '11px' }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Overview() {
  const activeAgents = agentData.filter(a => a.status === 'active').length
  const runningWf = workflowData.filter(w => w.status === 'running').length

  return (
    <div>
      <Topbar title="COMMAND OVERVIEW" subtitle="SYS:NOMINAL · 6 AGENTS ONLINE · REAL-TIME FEED" />
      <div className="p-6 space-y-6">

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="ACTIVE AGENTS" value={activeAgents} unit="/ 6" delta={12} color="primary" icon={Bot} />
          <StatCard label="WORKFLOWS" value={runningWf} unit="running" delta={-5} color="intel" icon={GitBranch} />
          <StatCard label="TASKS TODAY" value="1,847" unit="ops" delta={24} color="authority" icon={Zap} />
          <StatCard label="SUCCESS RATE" value="97.4" unit="%" delta={2} color="success" icon={CheckCircle} />
        </div>

        {/* Chart + Events */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Analytics Chart */}
          <Card className="lg:col-span-2 p-5">
            <SectionHeader title="REQUEST THROUGHPUT" subtitle="24H · LIVE TELEMETRY" />
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--apex-primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--apex-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--apex-intel)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--apex-intel)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="requests" name="Requests" stroke="var(--apex-primary)" strokeWidth={2} fill="url(#reqGrad)" />
                <Area type="monotone" dataKey="latency" name="Latency (ms)" stroke="var(--apex-intel)" strokeWidth={2} fill="url(#latGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Event Feed */}
          <Card className="p-5">
            <SectionHeader title="EVENT FEED" subtitle="LIVE · AUTO REFRESH" />
            <div className="space-y-3">
              {recentEvents.map(ev => (
                <div key={ev.id} className="flex gap-3">
                  <EventDot type={ev.type} />
                  <div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--apex-text-secondary)', fontSize: '11px' }}>{ev.msg}</p>
                    <p className="font-mono mt-0.5" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{ev.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Agents + Workflows */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Agents */}
          <Card className="p-5">
            <SectionHeader title="AGENT ROSTER" subtitle={`${activeAgents} ACTIVE`}
              action={<Button variant="ghost" size="sm">VIEW ALL</Button>} />
            <div className="space-y-3">
              {agentData.slice(0, 4).map(agent => (
                <div key={agent.id} className="flex items-center gap-3 py-2 border-b"
                  style={{ borderColor: 'var(--apex-border)' }}>
                  <div className="w-8 h-8 clip-corner flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--apex-primary-dim)', border: '1px solid var(--apex-primary)30' }}>
                    <Bot size={14} style={{ color: 'var(--apex-primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-medium" style={{ color: 'var(--apex-text-primary)', fontSize: '11px' }}>{agent.name}</span>
                      <Badge status={agent.status} />
                    </div>
                    <ProgressBar value={agent.load} color={agent.load > 80 ? 'danger' : agent.load > 60 ? 'primary' : 'intel'} />
                  </div>
                  <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--apex-text-muted)', fontSize: '10px', width: '32px', textAlign: 'right' }}>{agent.load}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Workflows */}
          <Card className="p-5">
            <SectionHeader title="ACTIVE WORKFLOWS" subtitle={`${runningWf} RUNNING`}
              action={<Button variant="ghost" size="sm">VIEW ALL</Button>} />
            <div className="space-y-3">
              {workflowData.map(wf => (
                <div key={wf.id} className="py-2 border-b" style={{ borderColor: 'var(--apex-border)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{wf.id}</span>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--apex-text-secondary)', fontSize: '11px' }}>{wf.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge status={wf.status} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={wf.progress}
                      color={wf.status === 'failed' ? 'danger' : wf.status === 'completed' ? 'success' : 'intel'} />
                    <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--apex-text-muted)', fontSize: '9px', width: '40px' }}>{wf.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
