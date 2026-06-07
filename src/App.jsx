import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Agents from './pages/Agents'
import Workflows from './pages/Workflows'
import Analytics from './pages/Analytics'
import Terminal from './pages/Terminal'
import Security from './pages/Security'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen" style={{ background: 'var(--apex-bg)' }}>
        <Sidebar />
        <main className="flex-1 ml-16 lg:ml-56 min-h-screen relative z-10">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/terminal" element={<Terminal />} />
            <Route path="/security" element={<Security />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
