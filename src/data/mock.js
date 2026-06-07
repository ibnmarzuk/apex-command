export const agentData = [
  { id: 1, name: 'SENTINEL-7', type: 'Security', status: 'active', tasks: 142, success: 98.2, load: 72 },
  { id: 2, name: 'NEXUS-3', type: 'Analytics', status: 'active', tasks: 89, success: 96.7, load: 54 },
  { id: 3, name: 'FORGE-1', type: 'Execution', status: 'busy', tasks: 211, success: 99.1, load: 91 },
  { id: 4, name: 'ORACLE-9', type: 'Intelligence', status: 'idle', tasks: 67, success: 94.3, load: 12 },
  { id: 5, name: 'VECTOR-2', type: 'Data Pipeline', status: 'active', tasks: 178, success: 97.8, load: 63 },
  { id: 6, name: 'PULSE-4', type: 'Monitor', status: 'warning', tasks: 33, success: 88.1, load: 44 },
]

export const analyticsData = [
  { time: '00:00', requests: 420, latency: 42, errors: 3 },
  { time: '04:00', requests: 180, latency: 38, errors: 1 },
  { time: '08:00', requests: 890, latency: 55, errors: 8 },
  { time: '12:00', requests: 1240, latency: 71, errors: 12 },
  { time: '16:00', requests: 1580, latency: 68, errors: 9 },
  { time: '20:00', requests: 1120, latency: 49, errors: 5 },
  { time: '24:00', requests: 640, latency: 44, errors: 4 },
]

export const workflowData = [
  { id: 'WF-001', name: 'Data Ingestion Pipeline', status: 'running', progress: 67, agent: 'FORGE-1', eta: '4m 22s' },
  { id: 'WF-002', name: 'Threat Analysis Scan', status: 'completed', progress: 100, agent: 'SENTINEL-7', eta: 'Done' },
  { id: 'WF-003', name: 'Model Retraining Batch', status: 'queued', progress: 0, agent: 'NEXUS-3', eta: 'Pending' },
  { id: 'WF-004', name: 'Report Generation', status: 'running', progress: 34, agent: 'ORACLE-9', eta: '11m 08s' },
  { id: 'WF-005', name: 'API Sync — External', status: 'failed', progress: 23, agent: 'VECTOR-2', eta: 'Failed' },
]

export const systemMetrics = [
  { label: 'CPU LOAD', value: 67, unit: '%', color: 'primary' },
  { label: 'MEMORY', value: 82, unit: '%', color: 'intel' },
  { label: 'NETWORK', value: 41, unit: 'Gbps', color: 'authority' },
  { label: 'UPTIME', value: 99.98, unit: '%', color: 'success' },
]

export const recentEvents = [
  { id: 1, type: 'success', msg: 'SENTINEL-7 blocked 3 intrusion attempts', time: '2m ago' },
  { id: 2, type: 'info', msg: 'NEXUS-3 completed analytics sweep', time: '7m ago' },
  { id: 3, type: 'warning', msg: 'PULSE-4 memory threshold at 88%', time: '14m ago' },
  { id: 4, type: 'danger', msg: 'WF-005 API Sync failed — retrying', time: '21m ago' },
  { id: 5, type: 'success', msg: 'Model v2.4.1 deployed successfully', time: '38m ago' },
  { id: 6, type: 'info', msg: 'Scheduled maintenance window in 2h', time: '1h ago' },
]
