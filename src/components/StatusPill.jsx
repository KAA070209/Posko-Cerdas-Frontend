import Icon from './Icon.jsx'

const variants = {
  Aktif: { tone: 'success', icon: 'check_circle' },
  Aman: { tone: 'success', icon: 'check_circle' },
  Tersedia: { tone: 'success', icon: 'check_circle' },
  Terverifikasi: { tone: 'success', icon: 'verified' },
  Berhasil: { tone: 'success', icon: 'check_circle' },
  Siaga: { tone: 'warning', icon: 'warning' },
  Penting: { tone: 'warning', icon: 'warning' },
  'Perlu Perhatian': { tone: 'warning', icon: 'warning' },
  'Perlu Tinjau': { tone: 'warning', icon: 'warning' },
  Kritis: { tone: 'danger', icon: 'error' },
  Nonaktif: { tone: 'danger', icon: 'cancel' },
  Gagal: { tone: 'danger', icon: 'error' },
  Bertugas: { tone: 'info', icon: 'schedule' },
  Tercatat: { tone: 'info', icon: 'info' },
}

export default function StatusPill({ status, withIcon = true }) {
  const variant = variants[status] || { tone: 'neutral', icon: 'schedule' }

  return (
    <span className={`pill pill-${variant.tone}`}>
      {withIcon && <Icon name={variant.icon} size={14} filled weight={500} />}
      {status}
    </span>
  )
}
