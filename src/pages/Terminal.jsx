import { useState, useRef, useEffect } from 'react'
import { Terminal as TermIcon, X, Minus, Square } from 'lucide-react'
import Topbar from '../components/Topbar'

const BOOT = [
  '> APEX COMMAND TERMINAL v2.4.1',
  '> Initializing secure shell...',
  '> Agent mesh connected — 6 nodes online',
  '> Type "help" for available commands',
  '',
]

const COMMANDS = {
  help: ['Available commands:', '  agents    — list all agents', '  status    — system status', '  clear     — clear terminal', '  ping      — ping agent mesh', '  deploy    — deploy agent', '  version   — show version', ''],
  agents: ['AGENT ROSTER:', '  [ACTIVE]  SENTINEL-7  · Security    · Load: 72%', '  [ACTIVE]  NEXUS-3     · Analytics   · Load: 54%', '  [BUSY]   FORGE-1     · Execution   · Load: 91%', '  [IDLE]   ORACLE-9    · Intelligence · Load: 12%', '  [ACTIVE]  VECTOR-2    · Pipeline    · Load: 63%', '  [WARN]   PULSE-4     · Monitor     · Load: 44%', ''],
  status: ['SYSTEM STATUS:', '  CPU:     67% · MEMORY: 82% · NETWORK: 41 Gbps', '  UPTIME:  99.98% · BUILD: 240607', '  AGENTS:  6 online / 0 offline', '  ALERTS:  1 warning · 0 critical', ''],
  ping: ['Pinging agent mesh...', '  SENTINEL-7 ··· 4ms  ✓', '  NEXUS-3    ··· 7ms  ✓', '  FORGE-1    ··· 3ms  ✓', '  ORACLE-9   ··· 12ms ✓', '  VECTOR-2   ··· 5ms  ✓', '  PULSE-4    ··· 8ms  ✓', 'All agents reachable.', ''],
  version: ['APEX COMMAND v2.4.1', 'Build: 240607 · Runtime: Node 20.x', 'Design System: APEX-DS v1.0', ''],
  deploy: ['Initiating agent deployment...', '  [1/4] Allocating resources...  ✓', '  [2/4] Loading model weights... ✓', '  [3/4] Connecting to mesh...    ✓', '  [4/4] Agent online.            ✓', 'Deployment complete.', ''],
}

export default function Terminal() {
  const [lines, setLines] = useState(BOOT)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [lines])

  const handleSubmit = (e) => {
    e.preventDefault()
    const cmd = input.trim().toLowerCase()
    if (!cmd) return

    const newLines = [...lines, `operator@apex:~$ ${cmd}`]
    if (cmd === 'clear') {
      setLines(BOOT)
    } else if (COMMANDS[cmd]) {
      setLines([...newLines, ...COMMANDS[cmd]])
    } else {
      setLines([...newLines, `Command not found: ${cmd}. Type "help" for commands.`, ''])
    }
    setHistory(h => [cmd, ...h])
    setHistIdx(-1)
    setInput('')
  }

  const handleKey = (e) => {
    if (e.key === 'ArrowUp') {
      const idx = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(idx)
      setInput(history[idx] || '')
    } else if (e.key === 'ArrowDown') {
      const idx = Math.max(histIdx - 1, -1)
      setHistIdx(idx)
      setInput(idx === -1 ? '' : history[idx])
    }
  }

  return (
    <div>
      <Topbar title="TERMINAL" subtitle="SECURE SHELL · AGENT MESH ACCESS" />
      <div className="p-6">
        <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--apex-border)', maxHeight: 'calc(100vh - 160px)' }}>
          {/* Window chrome */}
          <div className="flex items-center justify-between px-4 py-2 border-b"
            style={{ background: 'var(--apex-surface-3)', borderColor: 'var(--apex-border)' }}>
            <div className="flex items-center gap-2">
              <TermIcon size={12} style={{ color: 'var(--apex-primary)' }} />
              <span className="font-mono text-xs" style={{ color: 'var(--apex-text-muted)', fontSize: '10px' }}>APEX TERMINAL · SECURE · operator@apex</span>
            </div>
            <div className="flex gap-1.5">
              {[Minus, Square, X].map((Icon, i) => (
                <button key={i} className="w-3 h-3 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                  style={{ background: ['var(--apex-warning)', 'var(--apex-success)', 'var(--apex-danger)'][i] }}>
                </button>
              ))}
            </div>
          </div>

          {/* Terminal body */}
          <div className="p-4 overflow-y-auto font-mono text-xs leading-relaxed cursor-text"
            style={{ background: 'var(--apex-surface-0)', height: 'calc(100vh - 220px)', color: 'var(--apex-success)', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}
            onClick={() => inputRef.current?.focus()}>

            {lines.map((line, i) => (
              <div key={i} style={{
                color: line.startsWith('>') ? 'var(--apex-intel)' :
                  line.startsWith('operator@') ? 'var(--apex-primary)' :
                  line.startsWith('  [') ? (line.includes('ACTIVE') ? 'var(--apex-success)' : line.includes('BUSY') ? 'var(--apex-primary)' : line.includes('WARN') ? 'var(--apex-warning)' : 'var(--apex-text-muted)') :
                  line.includes('✓') ? 'var(--apex-success)' :
                  line.includes('not found') ? 'var(--apex-danger)' :
                  'var(--apex-text-secondary)',
                paddingLeft: line.startsWith('  ') ? '0' : '0'
              }}>
                {line || '\u00A0'}
              </div>
            ))}

            {/* Input line */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-1">
              <span style={{ color: 'var(--apex-primary)' }}>operator@apex:~$</span>
              <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
                autoFocus className="flex-1 bg-transparent outline-none caret-current"
                style={{ color: 'var(--apex-text-primary)', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }} />
            </form>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </div>
  )
}
