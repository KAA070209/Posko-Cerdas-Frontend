import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon.jsx'

export default function ProfileMenu({
  children,
  className = '',
  label = 'Menu profil',
  title,
  settingsId = 'akun',
  onNavigate,
  onLogout,
}) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  const placeMenu = useCallback(() => {
    const trigger = triggerRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return
    const rect = trigger.getBoundingClientRect()
    const width = Math.max(rect.width, 200)
    const menuHeight = menu.offsetHeight
    const gap = 6
    const padding = 8
    const left = Math.min(
      Math.max(padding, rect.left),
      window.innerWidth - width - padding,
    )
    let top = rect.bottom + gap
    if (
      top + menuHeight > window.innerHeight - padding &&
      rect.top - gap - menuHeight > padding
    ) {
      top = rect.top - gap - menuHeight
    }
    setPos({ top, left, width })
  }, [])

  useLayoutEffect(() => {
    if (open) placeMenu()
  }, [open, placeMenu])

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('button')?.focus()
    const handlePointer = (event) => {
      if (triggerRef.current?.contains(event.target)) return
      if (menuRef.current?.contains(event.target)) return
      setOpen(false)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    const handleViewport = () => setOpen(false)
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    window.addEventListener('resize', handleViewport)
    window.addEventListener('scroll', handleViewport, true)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
      window.removeEventListener('resize', handleViewport)
      window.removeEventListener('scroll', handleViewport, true)
    }
  }, [open])

  const runAction = (action) => {
    setOpen(false)
    action?.()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`${className} ${open ? 'is-open' : ''}`.trim()}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        title={title || undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            className="action-menu profile-menu"
            role="menu"
            aria-label={label}
            style={{
              top: pos?.top ?? -9999,
              left: pos?.left ?? -9999,
              width: pos?.width ?? 200,
            }}
          >
            <button
              type="button"
              role="menuitem"
              className="action-menu-item"
              onClick={() => runAction(() => onNavigate?.(settingsId))}
            >
              <Icon name="manage_accounts" size={17} weight={460} />
              <span>Pengaturan Akun</span>
            </button>
            <button
              type="button"
              role="menuitem"
              className="action-menu-item is-danger"
              onClick={() => runAction(onLogout)}
            >
              <Icon name="logout" size={17} weight={460} />
              <span>Keluar</span>
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
