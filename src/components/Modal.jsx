import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon.jsx'

export default function Modal({
  open,
  title,
  description,
  icon,
  iconTone = 'blue',
  children,
  footer,
  onClose,
  width = 560,
}) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', handleKey)
    // focus first focusable
    const t = window.setTimeout(() => {
      const el = cardRef.current?.querySelector(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      el?.focus?.()
    }, 30)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', handleKey)
      window.clearTimeout(t)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
      <div className="modal-card" ref={cardRef} style={{ maxWidth: width }}>
        <div className="modal-head">
          <div className="modal-head-main">
            {icon && (
              <span className={`modal-icon tone-${iconTone}`}>
                <Icon name={icon} size={20} filled weight={500} />
              </span>
            )}
            <div className="modal-head-text">
              <h2 className="modal-title">{title}</h2>
              {description && <p className="modal-desc">{description}</p>}
            </div>
          </div>
          <button type="button" className="icon-btn modal-close" aria-label="Tutup" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
