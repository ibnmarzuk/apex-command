import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts'
import Topbar from '../components/Topbar'
import { SectionHeader, Card } from '../components/UI'
import { analyticsData, agentData } from '../data/mock'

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

export default function Analytics() {
  return (
    <div>
      <Topbar title="ANALYTICS" subtitle="INTELLIGENCE · TELEMETRY · INSIGHTS" />
      <div className="p-6 space-y-6">

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'AVG LATENCY', value: '52', unit: 'ms', color: 'var(--apex-intel)' },
            { label: 'PEAK RPS', value: '1,580', unit: 'req/s', color: 'var(--apex-primary)' },
            { label: 'ERROR RATE', value: '0.6', unit: '%', color: 'var(--apex-danger)' },
            { label: 'DATA PROCESSED', value: '4.2', unit: 'TB', color: 'var(--apex-authority)' },
          ].map(k => (
            <Card key={k.label} className="p-4">
              <div className="font-mono text-xs mb-2" style={{ color: 'var(--apex-text-muted)', fontSize: '9px' }}>{k.label}</div>
              <div className="flex items-end gap-1">
                <span className="font-display font-700" style={{ fontSize: '28px', color: k.color, fontFamily: 'Rajdhani, sans-serif' }}>{k.value}</span>
                <span className="font-mono text-xs mb-1" style={{ color: 'var(--apex-text-muted)' }}>{k.unit}</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <SectionHeader title="REQUEST VOLUME" subtitle="24H WINDOW" />
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--apex-primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--apex-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--apex-border)" strokeDasharray="4 4" />
                <XAxis dataKey="time" tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="requests" name="Requests" stroke="var(--apex-primary)" strokeWidth={2} fill="url(#aGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-5">
            <SectionHeader title="AGENT PERFORMANCE" subtitle="TASKS COMPLETED" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={agentData} barSize={20}>
                <CartesianGrid stroke="var(--apex-border)" strokeDasharray="4 4" />
                <XAxis dataKey="name" tick={{ fill: 'var(--apex-text-muted)', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="tasks" name="Tasks" fill="var(--apex-intel)" radius={[2, 2, 0, 0]}
                  style={{ filter: 'drop-shadow(0 0 4px var(--apex-intel-glow))' }} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Error + Latency */}
        <Card className="p-5">
          <SectionHeader title="ERROR RATE vs LATENCY" subtitle="CORRELATION ANALYSIS" />
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={analyticsData}>
              <defs>
                <linearGradient id="errGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--apex-danger)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--apex-danger)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="latGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--apex-intel)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--apex-intel)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--apex-border)" strokeDasharray="4 4" />
              <XAxis dataKey="time" tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--apex-text-muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="errors" name="Errors" stroke="var(--apex-danger)" strokeWidth={2} fill="url(#errGrad)" />
              <Area type="monotone" dataKey="latency" name="Latency (ms)" stroke="var(--apex-intel)" strokeWidth={2} fill="url(#latGrad2)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
