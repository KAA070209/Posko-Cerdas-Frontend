import { useEffect, useRef, useState } from 'react'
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
  notifications = [],
  onMarkAllRead,
  onReadNotification,
  onClearNotifications,
  funds = 42500000,
  onKillSwitch,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef(null)
  const [brandFirst, ...brandRest] = appName.trim().split(/\s+/)
  const brandSecond = brandRest.join(' ')
  const unreadCount = notifications.filter((n) => !n.read).length
  const isCoordinator = user?.role === 'koordinator'
  const searchPlaceholder = isCoordinator
    ? 'Cari posko, barang, atau laporan...'
    : 'Cari posko, stok, atau UMKM...'
  const formattedFunds = `Rp ${new Intl.NumberFormat('id-ID').format(Number(funds) || 0)}`

  useEffect(() => {
    if (!notifOpen) return
    const handlePointer = (event) => {
      if (notifRef.current?.contains(event.target)) return
      setNotifOpen(false)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') setNotifOpen(false)
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [notifOpen])

  const openNotification = (item) => {
    onReadNotification?.(item.id)
    if (item.target) onNavigate?.(item.target)
    setNotifOpen(false)
  }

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
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
        />
      </label>

      <div className="topbar-actions">
        {isCoordinator && (
          <>
            <div className="topbar-funds" title="Sisa dana posko">
              <Icon name="account_balance_wallet" size={18} weight={500} className="topbar-funds-icon" />
              <span className="topbar-funds-text">
                <span className="topbar-funds-label">Sisa Dana</span>
                <span className="topbar-funds-value">{formattedFunds}</span>
              </span>
            </div>
            <button
              type="button"
              className="kill-switch-btn"
              onClick={onKillSwitch}
              aria-label="Kill Switch"
              title="Aktifkan Kill Switch"
            >
              <Icon name="power_settings_new" size={18} weight={550} />
              <span className="kill-switch-label">Kill Switch</span>
            </button>
          </>
        )}
        <button
          type="button"
          className="icon-btn assistant-btn"
          aria-label="Asisten AI Posko Cerdas"
          title="Asisten AI Posko Cerdas"
          onClick={onAssistant}
        >
          <Icon name="smart_toy" size={22} weight={500} />
        </button>
        <div className="notif-wrap" ref={notifRef}>
          <button
            type="button"
            className={`icon-btn ${unreadCount > 0 ? 'has-dot' : ''}`}
            aria-label={unreadCount > 0 ? `Notifikasi, ${unreadCount} belum dibaca` : 'Notifikasi'}
            aria-expanded={notifOpen}
            aria-haspopup="dialog"
            onClick={() => setNotifOpen((open) => !open)}
          >
            <Icon name={unreadCount > 0 ? 'notifications_unread' : 'notifications'} size={22} weight={480} />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </button>
          {notifOpen && (
            <div className="notif-pop" role="dialog" aria-label="Notifikasi">
              <div className="notif-head">
                <div>
                  <p className="notif-title">Notifikasi</p>
                  <p className="notif-subtitle">
                    {unreadCount > 0 ? `${unreadCount} belum dibaca` : 'Semua sudah dibaca'}
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button type="button" className="notif-link" onClick={onMarkAllRead}>
                    Tandai dibaca
                  </button>
                )}
              </div>

              <div className="notif-list">
                {notifications.length === 0 ? (
                  <div className="notif-empty">
                    <Icon name="notifications_off" size={22} className="notif-empty-icon" />
                    <p className="notif-empty-title">Tidak ada notifikasi</p>
                    <p className="notif-empty-text">Pembaruan penting akan muncul di sini.</p>
                  </div>
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`notif-item ${item.read ? 'is-read' : 'is-unread'}`}
                      onClick={() => openNotification(item)}
                    >
                      <span className={`notif-item-icon tone-${item.tone || 'blue'}`}>
                        <Icon name={item.icon || 'notifications'} size={16} weight={500} />
                      </span>
                      <span className="notif-item-body">
                        <span className="notif-item-top">
                          <span className="notif-item-title">{item.title}</span>
                          {!item.read && <span className="notif-unread-dot" aria-hidden="true" />}
                        </span>
                        <span className="notif-item-message">{item.message}</span>
                        <span className="notif-item-time">{item.time}</span>
                      </span>
                    </button>
                  ))
                )}
              </div>

              {notifications.length > 0 && (
                <div className="notif-foot">
                  <button type="button" className="notif-link" onClick={onClearNotifications}>
                    Bersihkan
                  </button>
                </div>
              )}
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
          {isCoordinator ? (
            <span className="topbar-avatar-initials" aria-hidden="true">KP</span>
          ) : (
            <Avatar className="topbar-avatar" src={user?.avatar} />
          )}
        </ProfileMenu>
      </div>
    </header>
  )
}
