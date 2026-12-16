import { useId } from 'react'

export default function Avatar({ className = '', src }) {
  const uid = useId().replace(/:/g, '')
  const bgId = `avatar-bg-${uid}`

  if (src) {
    return (
      <span className={`avatar ${className}`} aria-hidden="true">
        <img className="avatar-img" src={src} alt="" />
      </span>
    )
  }

  return (
    <span className={`avatar ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 80" role="img">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eceef1" />
            <stop offset="100%" stopColor="#c6ccd5" />
          </linearGradient>
        </defs>

        <rect width="80" height="80" fill={`url(#${bgId})`} />
        <circle cx="40" cy="28" r="23" fill="#ffffff" opacity="0.22" />

        <path d="M5 80c1.4-12 10.8-19.2 24.6-21.6L40 65.6l10.4-7.2C64.2 60.8 73.6 68 75 80H5Z" fill="#2b3a4d" />
        <path d="M31.2 58.6 40 65.6l8.8-7-2.2 21.4H33.4L31.2 58.6Z" fill="#f4f6f9" />
        <path d="M40 65.6 43.6 58l-3.6-1.4-3.6 1.4L40 65.6Z" fill="#22303f" />

        <path d="M35 46h10v10.6c0 3.2-10 3.2-10 0V46Z" fill="#d99b73" />
        <ellipse cx="40" cy="33.4" rx="13" ry="15" fill="#efb992" />
        <circle cx="26.9" cy="35.2" r="2.4" fill="#e2a67f" />
        <circle cx="53.1" cy="35.2" r="2.4" fill="#e2a67f" />

        <path
          d="M26.2 31.6c-.7-10.2 5.3-17.6 13.8-17.6 8.8 0 14.4 7.4 13.8 17.6-.6-4.3-2.2-7-4.6-8.3-2.8 1.6-6.4 2.3-10.4 2.3-3.8 0-7.1.7-9.5 2.4-1.8 1.2-2.8 2.5-3.1 3.6Z"
          fill="#241c18"
        />
        <path
          d="M27.9 36.4c0 9.4 5.3 15.2 12.1 15.2s12.1-5.8 12.1-15.2c-1.3 6.3-5.6 8.9-12.1 8.9s-10.8-2.6-12.1-8.9Z"
          fill="#3b3029"
        />

        <path d="M40 37.4v3.4" stroke="#d19571" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M36.6 43.6c2 1.4 4.8 1.4 6.8 0" stroke="#8c5741" strokeWidth="1.4" strokeLinecap="round" fill="none" />

        <g stroke="#202b38" strokeWidth="1.5" fill="rgba(255,255,255,0.14)">
          <rect x="28.5" y="30.4" width="10.4" height="7.8" rx="2.9" />
          <rect x="41.1" y="30.4" width="10.4" height="7.8" rx="2.9" />
        </g>
        <path d="M38.9 33.7h2.2" stroke="#202b38" strokeWidth="1.5" />
        <circle cx="33.7" cy="34" r="1.3" fill="#2a211c" />
        <circle cx="46.3" cy="34" r="1.3" fill="#2a211c" />
        <path
          d="M30.2 27.6c1.9-1.1 4.1-1.1 5.7-.4M44.1 27.2c1.6-.7 3.8-.7 5.7.4"
          stroke="#2b211b"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  )
}
