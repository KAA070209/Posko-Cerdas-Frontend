import { useState } from 'react'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import ProfileMenu from './ProfileMenu.jsx'

export default function Topbar({
  query,
  onQueryChange,
  onMenu,
  onAssistant,
  onNavigate,
  onLogout,
  appName = 'Posko Cerdas',
  user,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [brandFirst, ...brandRest] = appName.trim().split(/\s+/)
  const brandSecond = brandRest.join(' ')

  return (
    <header className="topbar">
      <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="Buka menu">
        <Icon name="menu" size={22} />
      </button>

      <div className="brand">
        <span className="brand-mark">
          <Icon name="warehouse" size={24} filled weight={500} />
        </span>
        <span className="brand-name">
          {brandFirst || 'Posko'}
          {brandSecond && (
            <>
              <br />
              {brandSecond}
            </>
          )}
        </span>
      </div>

      <label className="search">
        <Icon name="search" size={20} weight={480} className="search-icon" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Cari posko, stok, atau UMKM..."
          aria-label="Cari posko, stok, atau UMKM"
        />
      </label>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn assistant-btn"
          aria-label="Asisten AI Posko Cerdas"
          title="Asisten AI Posko Cerdas"
          onClick={onAssistant}
        >
          <Icon name="smart_toy" size={22} weight={500} />
        </button>
        <div className="notif-wrap">
          <button
            type="button"
            className="icon-btn has-dot"
            aria-label="Notifikasi"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((open) => !open)}
          >
            <Icon name="notifications" size={22} weight={480} />
            <span className="dot" />
          </button>
          {notifOpen && (
            <div className="notif-pop">
              <p className="notif-title">Notifikasi</p>
              <p className="notif-item">Stok air minum di Posko B kritis (300L tersisa).</p>
              <p className="notif-item">2 komoditas berada di bawah ambang minimum.</p>
            </div>
          )}
        </div>
        <ProfileMenu
          className="topbar-user"
          label="Menu profil"
          title={user ? `${user.name} — ${user.roleLabel}` : undefined}
          onNavigate={onNavigate}
          onLogout={onLogout}
        >
          <Avatar className="topbar-avatar" src={user?.avatar} />
        </ProfileMenu>
      </div>
    </header>
  )
}
