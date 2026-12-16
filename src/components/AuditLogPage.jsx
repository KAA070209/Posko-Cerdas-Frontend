import { useMemo, useState } from 'react'
import { auditLogRows, auditLogTotal } from '../data.js'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const aksiOptions = ['Semua Aksi', ...Array.from(new Set(auditLogRows.map((row) => row.aksi)))]
const modulOptions = ['Semua Modul', ...Array.from(new Set(auditLogRows.map((row) => row.modul)))]
const statusOptions = ['Semua Status', ...Array.from(new Set(auditLogRows.map((row) => row.status)))]

const summary = [
  {
    id: 'total',
    label: 'Total Catatan Audit',
    value: `${auditLogTotal} Log`,
    note: 'Tercatat oleh sistem',
    noteTone: 'muted',
    icon: 'history',
    tone: 'blue',
  },
  {
    id: 'hari-ini',
    label: 'Aktivitas Hari Ini',
    value: `${auditLogRows.filter((row) => row.waktu.includes('15 Mei 2025')).length} Aktivitas`,
    note: '15 Mei 2025',
    noteTone: 'muted',
    icon: 'today',
    tone: 'indigo',
  },
  {
    id: 'perlu-tinjau',
    label: 'Perlu Ditinjau',
    value: `${auditLogRows.filter((row) => row.status === 'Perlu Tinjau').length} Catatan`,
    note: 'Butuh verifikasi admin',
    noteTone: 'warning',
    icon: 'warning',
    tone: 'amber',
  },
  {
    id: 'gagal',
    label: 'Aksi Gagal',
    value: `${auditLogRows.filter((row) => row.status === 'Gagal').length} Catatan`,
    note: 'Periksa penyebabnya',
    noteTone: 'danger',
    icon: 'error',
    tone: 'danger',
  },
]

const aksiTone = (aksi) => {
  if (aksi === 'Hapus') return 'danger'
  if (aksi === 'Buat') return 'success'
  if (aksi === 'Ubah' || aksi === 'Ubah Peran') return 'info'
  if (aksi === 'Ekspor') return 'warning'
  return 'neutral'
}

const aksiIcon = (aksi) => {
  if (aksi === 'Hapus') return 'delete'
  if (aksi === 'Buat') return 'add_circle'
  if (aksi === 'Ubah' || aksi === 'Ubah Peran') return 'edit'
  if (aksi === 'Login') return 'login'
  if (aksi === 'Ekspor') return 'download'
  return 'history'
}

const csvCell = (value) => `"${String(value).replace(/"/g, '""')}"`

export default function AuditLogPage({ query, onQueryChange, notify }) {
  const [aksi, setAksi] = useState('Semua Aksi')
  const [modul, setModul] = useState('Semua Modul')
  const [status, setStatus] = useState('Semua Status')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return auditLogRows.filter((row) => {
      const cocokAksi = aksi === 'Semua Aksi' || row.aksi === aksi
      const cocokModul = modul === 'Semua Modul' || row.modul === modul
      const cocokStatus = status === 'Semua Status' || row.status === status
      const cocokPencarian =
        !term ||
        [row.id, row.pengguna, row.peran, row.aksi, row.modul, row.detail, row.status].some(
          (value) => String(value).toLowerCase().includes(term),
        )
      return cocokAksi && cocokModul && cocokStatus && cocokPencarian
    })
  }, [query, aksi, modul, status])

  const handleExport = () => {
    const header = ['ID Log', 'Waktu', 'Pengguna', 'Peran', 'Aksi', 'Modul', 'Detail', 'Status']
    const lines = [
      header,
      ...filtered.map((row) => [
        row.id,
        row.waktu,
        row.pengguna,
        row.peran,
        row.aksi,
        row.modul,
        row.detail,
        row.status,
      ]),
    ]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'audit-log.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} catatan audit diekspor ke CSV`)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Audit Log Sistem</h1>
          <p className="page-subtitle">
            Jejak aktivitas pengguna dan perubahan data penting untuk transparansi dan akuntabilitas
            operasional posko.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}>
            <Icon name="download" size={18} weight={480} />
            Ekspor CSV
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel audit-filters">
        <label className="field">
          <span className="field-label">Aksi</span>
          <select className="select" value={aksi} onChange={(event) => setAksi(event.target.value)}>
            {aksiOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Modul</span>
          <select
            className="select"
            value={modul}
            onChange={(event) => setModul(event.target.value)}
          >
            {modulOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Status</span>
          <select
            className="select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Pencarian</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input
              className="input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Cari pengguna, modul, atau detail..."
            />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head audit-panel-head">
          <h2 className="panel-title">Riwayat Aktivitas</h2>
          <span className="audit-panel-meta">
            Menampilkan {filtered.length} dari {auditLogTotal} catatan
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table audit-table">
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Pengguna</th>
                <th>Aksi</th>
                <th>Modul</th>
                <th>Detail Aktivitas</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="audit-time">
                    <span className="audit-time-main">{row.waktu}</span>
                    <span className="audit-id">{row.id}</span>
                  </td>
                  <td className="audit-user-cell">
                    <p className="audit-user-name">{row.pengguna}</p>
                    <p className="audit-user-role">{row.peran}</p>
                  </td>
                  <td>
                    <span className={`audit-action is-${aksiTone(row.aksi)}`}>
                      <Icon name={aksiIcon(row.aksi)} size={14} weight={520} />
                      {row.aksi}
                    </span>
                  </td>
                  <td className="audit-module">{row.modul}</td>
                  <td className="audit-detail">{row.detail}</td>
                  <td>
                    <StatusPill status={row.status} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={6}>
                    Tidak ada catatan audit yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
