import { useCallback, useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import StatCard from './components/StatCard.jsx'
import MasterTable from './components/MasterTable.jsx'
import BottomPanels from './components/BottomPanels.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import Icon from './components/Icon.jsx'
import { stats } from './data.js'
import { clearSettings, loadSettings, saveSettings, themeById } from './settings.js'

export default function App() {
  const [active, setActive] = useState('ringkasan')
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [settings, setSettings] = useState(loadSettings)
  const timerRef = useRef(null)

  const notify = useCallback((message) => {
    setToast(message)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  useEffect(() => {
    const theme = themeById(settings.identity.colorTheme)
    const root = document.documentElement
    root.style.setProperty('--blue', theme.accent)
    root.style.setProperty('--blue-dark', theme.dark)
    root.style.setProperty('--blue-soft', theme.soft)
    document.title = settings.identity.appName
  }, [settings])

  const handleNavigate = (id) => {
    setActive(id)
    setSidebarOpen(false)
    if (id !== 'ringkasan' && id !== 'pengaturan') {
      notify(`Menu ${id} sedang disiapkan pada prototipe ini`)
    }
  }

  const handleSaveSettings = (next) => {
    setSettings(next)
    saveSettings(next)
    notify('Pengaturan disimpan dan diterapkan ke seluruh layar')
  }

  const handleResetSettings = (next) => {
    setSettings(next)
    clearSettings()
    notify('Pengaturan dikembalikan ke nilai default')
  }

  return (
    <div className="app">
      <Topbar
        query={query}
        onQueryChange={setQuery}
        onMenu={() => setSidebarOpen(true)}
        onAssistant={() => notify('Membuka Asisten AI Posko Cerdas')}
        appName={settings.identity.appName}
      />

      <div className="shell">
        <Sidebar
          active={active}
          onNavigate={handleNavigate}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="content">
          {active === 'pengaturan' ? (
            <SettingsPage
              settings={settings}
              onSave={handleSaveSettings}
              onReset={handleResetSettings}
              notify={notify}
            />
          ) : (
            <>
              <div className="page-head">
                <div>
                  <h1 className="page-title">Dashboard Admin &amp; Data Master</h1>
                  <p className="page-subtitle">
                    Pengelolaan data posko, stok logistik, relawan, pemasok UMKM lokal, dan
                    pengguna sistem.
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
            </>
          )}
        </main>
      </div>

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  )
}
