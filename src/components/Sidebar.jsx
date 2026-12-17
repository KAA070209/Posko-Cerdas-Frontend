import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import ProfileMenu from './ProfileMenu.jsx'

const mainMenu = [
  { id: 'ringkasan', label: 'Ringkasan Master', icon: 'grid_view' },
  { id: 'posko', label: 'Manajemen Posko', icon: 'home' },
  { id: 'stok', label: 'Stok Logistik', icon: 'inventory_2' },
  { id: 'relawan', label: 'Relawan', icon: 'groups' },
  { id: 'pemasok', label: 'Katalog Pemasok UMKM', icon: 'storefront' },
  { id: 'pengguna', label: 'Pengguna & Peran', icon: 'manage_accounts' },
  { id: 'audit', label: 'Audit Log', icon: 'history' },
]

const footerMenu = [
  { id: 'panduan', label: 'Panduan Admin', icon: 'help' },
  { id: 'pengaturan', label: 'Pengaturan Sistem', icon: 'settings' },
]

const coordinatorMainMenu = [
  { id: 'ringkasan', label: 'Beranda Koordinator', icon: 'dashboard' },
  { id: 'persetujuan', label: 'Antrean Persetujuan', icon: 'fact_check', badgeKey: 'persetujuan' },
  { id: 'peta', label: 'Peta Situasi', icon: 'map' },
  { id: 'pengadaan', label: 'Pengadaan Lokal & Buku Dana', icon: 'storefront' },
  { id: 'jejak-agen', label: 'Jejak Agen & Anggaran Otonomi', icon: 'smart_toy' },
]

const coordinatorFooterMenu = [
  { id: 'panduan-darurat', label: 'Panduan Darurat', icon: 'help' },
  { id: 'pengaturan-posko', label: 'Pengaturan Posko', icon: 'tune' },
]

export default function Sidebar({ active, onNavigate, open, onClose, user, onLogout, pendingApprovalCount = 0 }) {
  const isCoordinator = user?.role === 'koordinator'
  const mainItems = isCoordinator ? coordinatorMainMenu : mainMenu
  const footerItems = isCoordinator ? coordinatorFooterMenu : footerMenu
  const badges = { persetujuan: pendingApprovalCount }

  return (
    <>
      <div className={`sidebar-scrim ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isCoordinator ? 'is-coordinator' : ''} ${open ? 'is-open' : ''}`}>
        <ProfileMenu
          className="profile-card profile-trigger"
          label="Menu profil"
          onNavigate={onNavigate}
          onLogout={onLogout}
        >
          {isCoordinator ? (
            <>
              <span className="coord-side-avatar" aria-hidden="true">KP</span>
              <div className="profile-meta">
                <span className="profile-name">{user?.scope ?? 'Posko Utama Sektor A'}</span>
                <span className="coord-agent-status">
                  <span className="coord-agent-dot" aria-hidden="true" />
                  Agen AI: Aktif
                </span>
              </div>
            </>
          ) : (
            <>
              <Avatar className="profile-avatar" src={user?.avatar} />
              <div className="profile-meta">
                <span className="profile-name">{user?.name ?? 'Tamu'}</span>
                <span className="profile-role">
                  {user ? `${user.roleLabel} • ${user.scope}` : 'Belum masuk'}
                </span>
              </div>
              <Icon name="expand_more" size={18} weight={460} className="profile-chevron" />
            </>
          )}
        </ProfileMenu>

        <nav className="nav">
          {mainItems.map((item) => {
            const isActive = active === item.id
            const badgeValue = item.badgeKey ? badges[item.badgeKey] : item.badge
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon name={item.icon} size={20} filled={isActive} weight={isActive ? 500 : 460} />
                <span className="nav-item-label">{item.label}</span>
                {badgeValue > 0 ? <span className="nav-badge">{badgeValue}</span> : null}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          {footerItems.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon
                  name={item.icon}
                  size={20}
                  filled={isActive}
                  weight={isActive ? 500 : 460}
                />
                <span className="nav-item-label">{item.label}</span>
              </button>
            )
          })}
        </div>
      </aside>
    </>
  )
}
