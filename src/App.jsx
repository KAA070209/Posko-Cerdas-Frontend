import { useCallback, useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import StatCard from './components/StatCard.jsx'
import MasterTable from './components/MasterTable.jsx'
import BottomPanels from './components/BottomPanels.jsx'
import Icon from './components/Icon.jsx'
import { stats } from './data.js'

export default function App() {
  const [active, setActive] = useState('ringkasan')
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')
  const timerRef = useRef(null)

  const notify = useCallback((message) => {
    setToast(message)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleNavigate = (id) => {
    setActive(id)
    setSidebarOpen(false)
    if (id !== 'ringkasan') {
      notify(`Menu ${id} sedang disiapkan pada prototipe ini`)
    }
  }

  return (
    <div className="app">
      <Topbar
        query={query}
        onQueryChange={setQuery}
        onMenu={() => setSidebarOpen(true)}
        onAssistant={() => notify('Membuka Asisten AI Posko Cerdas')}
      />

      <div className="shell">
        <Sidebar
          active={active}
          onNavigate={handleNavigate}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="content">
          <div className="page-head">
            <div>
              <h1 className="page-title">Dashboard Admin &amp; Data Master</h1>
              <p className="page-subtitle">
                Pengelolaan data posko, stok logistik, relawan, pemasok UMKM lokal, dan pengguna
                sistem.
              </p>
            </div>
            <div className="page-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => notify('Membuka Audit Log Sistem')}
              >
                <Icon name="history" size={18} weight={450} />
                Audit Log Sistem
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => notify('Membuka formulir data baru')}
              >
                <Icon name="add" size={19} weight={600} />
                Tambah Data Baru
              </button>
            </div>
          </div>

          <section className="stats-grid">
            {stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </section>

          <MasterTable query={query} onAction={notify} />

          <BottomPanels onAction={notify} />
        </main>
      </div>

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  )
}
