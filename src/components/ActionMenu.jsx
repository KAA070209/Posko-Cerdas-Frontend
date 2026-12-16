import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon.jsx'

export default function ActionMenu({ items, label = 'Aksi' }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  const placeMenu = useCallback(() => {
    const trigger = triggerRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return
    const rect = trigger.getBoundingClientRect()
    const menuRect = menu.getBoundingClientRect()
    const gap = 6
    const padding = 8
    const left = Math.min(
      Math.max(padding, rect.right - menuRect.width),
      window.innerWidth - menuRect.width - padding,
    )
    let top = rect.bottom + gap
    if (
      top + menuRect.height > window.innerHeight - padding &&
      rect.top - gap - menuRect.height > padding
    ) {
      top = rect.top - gap - menuRect.height
    }
    setPos({ top, left })
  }, [])

  useLayoutEffect(() => {
    if (open) placeMenu()
  }, [open, placeMenu])

  useEffect(() => {
    if (!open) return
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

  return (
    <span className="action-menu-wrap">
      <button
        ref={triggerRef}
        type="button"
        className={`action-trigger ${open ? 'is-open' : ''}`}
        aria-label={`Buka menu ${label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="more_vert" size={20} weight={520} />
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            className="action-menu"
            role="menu"
            aria-label={label}
            style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999 }}
          >
            {items.map((item, index) => (
              <button
                key={`${item.label}-${index}`}
                type="button"
                role="menuitem"
                className={`action-menu-item ${item.danger ? 'is-danger' : ''}`}
                disabled={item.disabled}
                title={item.title || undefined}
                onClick={() => {
                  setOpen(false)
                  item.onClick?.()
                }}
              >
                {item.icon && <Icon name={item.icon} size={17} weight={460} />}
                <span>{item.label}</span>
              </button>
            ))}
          </div>,
          document.body,
        )}
    </span>
  )
}
