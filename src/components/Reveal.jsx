import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-reveal wrapper. Adds `is-visible` when the element enters the viewport.
 * Use `delay` (ms) for stagger and `variant` for animation style.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  variant = 'fade-up',
  delay = 0,
  threshold = 0.15,
  once = true,
  children,
  style,
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setVisible(false)
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px 0px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, once])

  const classes = ['reveal', `reveal-${variant}`, visible ? 'is-visible' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  )
}
