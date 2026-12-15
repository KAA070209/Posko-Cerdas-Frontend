import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'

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

export default function Sidebar({ active, onNavigate, open, onClose, user, onLogout }) {
  return (
    <>
      <div className={`sidebar-scrim ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="profile-card">
          <Avatar className="profile-avatar" />
          <div className="profile-meta">
            <span className="profile-name">{user?.name ?? 'Tamu'}</span>
            <span className="profile-role">
              {user ? `${user.roleLabel} • ${user.scope}` : 'Belum masuk'}
            </span>
          </div>
        </div>

        <nav className="nav">
          {mainMenu.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon name={item.icon} size={20} filled={isActive} weight={isActive ? 500 : 460} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          {footerMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-item"
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} size={20} weight={460} />
              <span>{item.label}</span>
            </button>
          ))}
          {onLogout && (
            <button type="button" className="nav-item nav-item-logout" onClick={onLogout}>
              <Icon name="logout" size={20} weight={460} />
              <span>Keluar</span>
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
