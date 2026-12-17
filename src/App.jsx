import { useCallback, useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import StatCard from './components/StatCard.jsx'
import MasterTable from './components/MasterTable.jsx'
import BottomPanels from './components/BottomPanels.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import AccountSettingsPage from './components/AccountSettingsPage.jsx'
import KatalogPemasokPage from './components/KatalogPemasokPage.jsx'
import StokLogistikPage from './components/StokLogistikPage.jsx'
import PenggunaPeranPage from './components/PenggunaPeranPage.jsx'
import ManajemenPoskoPage from './components/ManajemenPoskoPage.jsx'
import RelawanPage from './components/RelawanPage.jsx'
import AuditLogPage from './components/AuditLogPage.jsx'
import PanduanAdminPage from './components/PanduanAdminPage.jsx'
import KoordinatorDashboard from './components/KoordinatorDashboard.jsx'
import PersetujuanKoordinatorPage from './components/PersetujuanKoordinatorPage.jsx'
import LandingPage from './components/LandingPage.jsx'
import LoginPage from './components/LoginPage.jsx'
import RegisterPage from './components/RegisterPage.jsx'
import Modal from './components/Modal.jsx'
import AIAssistant from './components/AIAssistant.jsx'
import Icon from './components/Icon.jsx'
import { notifikasiAwal, notifikasiKoordinator, stats } from './data.js'
import { clearSettings, loadSettings, saveSettings, themeById } from './settings.js'
import { clearSession, loadSession, saveSession, updateSession } from './auth.js'

export default function App() {
  const [user, setUser] = useState(loadSession)
  const [authView, setAuthView] = useState('landing')
  const [active, setActive] = useState('ringkasan')
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [settings, setSettings] = useState(loadSettings)
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [killSwitchOpen, setKillSwitchOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [notifications, setNotifications] = useState(() =>
    user?.role === 'koordinator' ? notifikasiKoordinator : notifikasiAwal,
  )
  const [pendingApprovalCount, setPendingApprovalCount] = useState(2)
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
    document.title = user
      ? settings.identity.appName
      : authView === 'register'
        ? `Daftar - ${settings.identity.appName}`
        : authView === 'login'
          ? `Masuk - ${settings.identity.appName}`
          : `${settings.identity.appName} - Koordinasi Bantuan Bencana & Pendanaan UMKM Lokal`
  }, [settings, user, authView])

  const handleNavigate = (id) => {
    setActive(id)
    setSidebarOpen(false)
    if (
      id !== 'ringkasan' && id !== 'pengaturan' && id !== 'akun' && id !== 'pemasok' && id !== 'stok' && id !== 'pengguna' && id !== 'posko' && id !== 'relawan' && id !== 'audit' && id !== 'panduan' && id !== 'persetujuan'
    ) {
      notify(`Menu ${id} sedang disiapkan pada prototipe ini`)
    }
  }

  const handleSaveSettings = (next) => { setSettings(next); saveSettings(next); notify('Pengaturan disimpan dan diterapkan ke seluruh layar') }
  const handleResetSettings = (next) => { setSettings(next); clearSettings(); notify('Pengaturan dikembalikan ke nilai default') }
  const handleSaveAccount = (next) => { setUser(next); updateSession(next); notify('Profil akun diperbarui') }
  const handleLogin = (account, remember) => { saveSession(account, remember); setUser(account); setNotifications(account.role === 'koordinator' ? notifikasiKoordinator : notifikasiAwal); setAuthView('login'); setActive('ringkasan'); setQuery(''); window.scrollTo(0, 0) }
  const handleLogout = () => { clearSession(); setUser(null); setNotifications(notifikasiAwal); setAuthView('landing'); setActive('ringkasan'); setSidebarOpen(false); setToast(''); setAssistantOpen(false); setKillSwitchOpen(false); window.scrollTo(0, 0) }
  const handleMarkAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  const handleReadNotification = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  const handleClearNotifications = () => { setNotifications([]); notify('Semua notifikasi dibersihkan') }
  const showRegister = () => { setAuthView('register'); window.scrollTo(0, 0) }
  const showLogin = () => { setAuthView('login'); window.scrollTo(0, 0) }
  const showLanding = () => { setAuthView('landing'); window.scrollTo(0, 0) }

  const quickTargets = [
    { id: 'posko', icon: 'home', label: 'Posko', desc: 'Tambah data posko baru' },
    { id: 'stok', icon: 'inventory_2', label: 'Stok Logistik', desc: 'Tambah barang/stok' },
    { id: 'relawan', icon: 'volunteer_activism', label: 'Relawan', desc: 'Tambah relawan baru' },
    { id: 'pemasok', icon: 'storefront', label: 'Pemasok UMKM', desc: 'Tambah mitra pemasok' },
    { id: 'pengguna', icon: 'group', label: 'Pengguna', desc: 'Tambah akun pengguna' },
  ]

  if (!user) {
    if (authView === 'landing') return <div className="page-enter-soft" key="landing"><LandingPage appName={settings.identity.appName} onLogin={showLogin} onRegister={showRegister} /></div>
    if (authView === 'register') return <div className="page-enter-soft" key="register"><RegisterPage onBackToLogin={showLogin} onHome={showLanding} appName={settings.identity.appName} /></div>
    return <div className="page-enter-soft" key="login"><LoginPage onLogin={handleLogin} onRegister={showRegister} onHome={showLanding} appName={settings.identity.appName} /></div>
  }

  return (
    <div className="app page-enter-soft">
      <Topbar
        query={query}
        onQueryChange={setQuery}
        onMenu={() => setSidebarOpen(true)}
        onAssistant={() => setAssistantOpen(true)}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        appName={settings.identity.appName}
        user={user}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onReadNotification={handleReadNotification}
        onClearNotifications={handleClearNotifications}
        funds={42500000}
        onKillSwitch={() => setKillSwitchOpen(true)}
      />

      <div className="shell">
        <Sidebar active={active} onNavigate={handleNavigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} onLogout={handleLogout} pendingApprovalCount={pendingApprovalCount} />

        <main className="content">
          <div key={active} className="content-panel-enter">
            {active === 'panduan' ? (
              <PanduanAdminPage onNavigate={handleNavigate} notify={notify} onOpenAssistant={() => setAssistantOpen(true)} />
            ) : active === 'ringkasan' && user.role === 'koordinator' ? (
              <KoordinatorDashboard query={query} onNavigate={handleNavigate} notify={notify} pendingApprovalCount={pendingApprovalCount} />
            ) : active === 'persetujuan' && user.role === 'koordinator' ? (
              <PersetujuanKoordinatorPage query={query} notify={notify} onPendingCountChange={setPendingApprovalCount} />
            ) : active === 'pengaturan' ? (
              <SettingsPage settings={settings} onSave={handleSaveSettings} onReset={handleResetSettings} notify={notify} />
            ) : active === 'akun' ? (
              <AccountSettingsPage user={user} onSave={handleSaveAccount} notify={notify} />
            ) : active === 'pemasok' ? (
              <KatalogPemasokPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : active === 'stok' ? (
              <StokLogistikPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : active === 'pengguna' ? (
              <PenggunaPeranPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : active === 'posko' ? (
              <ManajemenPoskoPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : active === 'relawan' ? (
              <RelawanPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : active === 'audit' ? (
              <AuditLogPage query={query} onQueryChange={setQuery} notify={notify} />
            ) : (
              <>
                <div className="page-head">
                  <div>
                    <h1 className="page-title">Dashboard Admin &amp; Data Master</h1>
                    <p className="page-subtitle">Pengelolaan data posko, stok logistik, relawan, pemasok UMKM lokal, dan pengguna sistem.</p>
                  </div>
                  <div className="page-actions">
                    <button type="button" className="btn btn-outline" onClick={() => handleNavigate('audit')}><Icon name="history" size={18} weight={450} />Audit Log Sistem</button>
                    <button type="button" className="btn btn-primary" onClick={() => setQuickAddOpen(true)}><Icon name="add" size={19} weight={600} />Tambah Data Baru</button>
                  </div>
                </div>
                <section className="stats-grid">{stats.map((stat) => (<div key={stat.id} className="stagger-item"><StatCard stat={stat} /></div>))}</section>
                <MasterTable query={query} onAction={notify} />
                <BottomPanels onAction={notify} onOpenCatalog={() => handleNavigate('pemasok')} />
              </>
            )}
          </div>
        </main>
      </div>

      <Modal open={quickAddOpen} title="Tambah Data Baru" description="Pilih jenis data yang ingin ditambahkan. Anda akan diarahkan ke formulir yang sesuai." icon="add_circle" onClose={() => setQuickAddOpen(false)} width={560}
        footer={<button type="button" className="btn btn-ghost" onClick={() => setQuickAddOpen(false)}>Tutup</button>}>
        <div style={{ display: 'grid', gap: 10 }}>
          {quickTargets.map((t) => (
            <button key={t.id} type="button" className="action-menu-item" style={{ padding: '12px 12px', border: '1px solid var(--border)', borderRadius: 10, background: '#fff' }}
              onClick={() => { setQuickAddOpen(false); handleNavigate(t.id); notify(`Gunakan tombol tambah pada halaman ${t.label}.`); }}>
              <span className="settings-card-icon tone-blue" style={{ width: 36, height: 36 }}><Icon name={t.icon} size={18} /></span>
              <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{t.label}</span>
                <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>{t.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </Modal>

      <Modal
        open={killSwitchOpen}
        title="Aktifkan Kill Switch?"
        description="Seluruh proses otomatis AI Agent dan pengadaan akan dihentikan sementara sampai diaktifkan kembali."
        icon="power_settings_new"
        onClose={() => setKillSwitchOpen(false)}
        width={480}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setKillSwitchOpen(false)}>Batal</button>
            <button
              type="button"
              className="btn btn-danger-solid"
              onClick={() => {
                setKillSwitchOpen(false)
                notify('Kill Switch diaktifkan — operasi otomatis dihentikan sementara')
              }}
            >
              <Icon name="power_settings_new" size={18} weight={550} />
              Aktifkan Kill Switch
            </button>
          </>
        }
      >
        <p className="confirm-text">
          Gunakan hanya saat keadaan darurat atau sistem perlu dihentikan segera. Tindakan ini akan
          tercatat di <strong>Audit Log Sistem</strong>.
        </p>
      </Modal>

      <AIAssistant open={assistantOpen} onClose={() => setAssistantOpen(false)} settings={settings} user={user} onNavigate={handleNavigate} notify={notify} />

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  )
}
