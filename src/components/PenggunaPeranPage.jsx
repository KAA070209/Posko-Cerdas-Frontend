import { useMemo, useState } from 'react'
import { penggunaPeranRows, penggunaPeranTotal } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const peranOptions = [
  'Semua Peran',
  ...Array.from(new Set(penggunaPeranRows.map((row) => row.peran))),
]

const statusOptions = ['Semua', 'Aktif', 'Nonaktif']

const sektorOptions = [
  'Semua Sektor',
  ...Array.from(new Set(penggunaPeranRows.map((row) => row.posko))),
]

const summary = [
  {
    id: 'total',
    label: 'Total Pengguna Terdaftar',
    value: '24 Akun',
    note: 'Semua peran aktif',
    noteTone: 'success',
    noteIcon: 'check_circle',
    icon: 'group',
    tone: 'blue',
  },
  {
    id: 'koordinator',
    label: 'Koordinator & Admin',
    value: '6 Akun',
    note: '2 Admin, 4 Koordinator Posko',
    noteTone: 'muted',
    icon: 'admin_panel_settings',
    tone: 'indigo',
  },
  {
    id: 'relawan',
    label: 'Relawan Terdaftar',
    value: '12 Akun',
    note: 'Tersebar di 4 sektor posko',
    noteTone: 'muted',
    icon: 'volunteer_activism',
    tone: 'blue',
  },
  {
    id: 'pemasok',
    label: 'Pemasok UMKM',
    value: '6 Akun',
    note: 'Mitra pengadaan lokal',
    noteTone: 'muted',
    icon: 'storefront',
    tone: 'amber',
  },
]

const roleMeta = {
  Admin: { tone: 'admin', icon: 'shield' },
  'Koordinator Posko': { tone: 'koordinator', icon: 'person_check' },
  Relawan: { tone: 'relawan', icon: 'volunteer_activism' },
  'Pemasok UMKM': { tone: 'pemasok', icon: 'storefront' },
}

const csvCell = (value) => `"${String(value).replace(/"/g, '""')}"`

export default function PenggunaPeranPage({ query, onQueryChange, notify }) {
  const [peran, setPeran] = useState('Semua Peran')
  const [status, setStatus] = useState('Semua')
  const [sektor, setSektor] = useState('Semua Sektor')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return penggunaPeranRows.filter((row) => {
      const cocokPeran = peran === 'Semua Peran' || row.peran === peran
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokSektor = sektor === 'Semua Sektor' || row.posko === sektor
      const cocokPencarian =
        !term ||
        [row.nama, row.email, row.peran, row.posko].some((value) =>
          String(value).toLowerCase().includes(term),
        )
      return cocokPeran && cocokStatus && cocokSektor && cocokPencarian
    })
  }, [query, peran, status, sektor])

  const handleExport = () => {
    const header = ['Nama', 'Email', 'Peran', 'Posko / Wilayah Tugas', 'Status', 'Login Terakhir']
    const lines = [
      header,
      ...filtered.map((row) => [
        row.nama,
        row.email,
        row.peran,
        row.posko,
        row.status,
        row.loginTerakhir,
      ]),
    ]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'pengguna-peran.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} pengguna diekspor ke CSV`)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Pengguna &amp; Peran</h1>
          <p className="page-subtitle">
            Pengelolaan akun pengguna, hak akses berbasis peran (RBAC), dan status aktif untuk
            Admin, Koordinator Posko, Relawan, dan Pemasok UMKM.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}>
            <Icon name="download" size={18} weight={480} />
            Ekspor CSV
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => notify('Membuka formulir Tambah Pengguna')}
          >
            <Icon name="person_add" size={19} weight={500} />
            Tambah Pengguna
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel pengguna-filters">
        <label className="field">
          <span className="field-label">Peran</span>
          <select
            className="select"
            value={peran}
            onChange={(event) => setPeran(event.target.value)}
          >
            {peranOptions.map((option) => (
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
          <span className="field-label">Posko / Sektor</span>
          <select
            className="select"
            value={sektor}
            onChange={(event) => setSektor(event.target.value)}
          >
            {sektorOptions.map((option) => (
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
              placeholder="Cari nama atau email..."
            />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head pengguna-panel-head">
          <h2 className="panel-title">Daftar Pengguna &amp; Hak Akses</h2>
          <span className="pengguna-panel-meta">
            Menampilkan {filtered.length} dari {penggunaPeranTotal} akun
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table pengguna-table">
            <thead>
              <tr>
                <th>Nama &amp; Email</th>
                <th>Peran</th>
                <th>Posko / Wilayah Tugas</th>
                <th>Status</th>
                <th>Login Terakhir</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const role = roleMeta[row.peran] || { tone: 'relawan', icon: 'person' }
                return (
                  <tr key={row.id}>
                    <td className="pengguna-name-cell">
                      <p className="pengguna-name">{row.nama}</p>
                      <p className="pengguna-email">{row.email}</p>
                    </td>
                    <td>
                      <span className={`role-pill is-${role.tone}`}>
                        <Icon name={role.icon} size={14} filled weight={500} />
                        {row.peran}
                      </span>
                    </td>
                    <td className="pengguna-posko">{row.posko}</td>
                    <td>
                      <StatusPill status={row.status} />
                    </td>
                    <td className="pengguna-login">{row.loginTerakhir}</td>
                    <td className="col-actions">
                      <ActionMenu
                        label={`Aksi ${row.nama}`}
                        items={[
                          {
                            label: 'Ubah Peran',
                            icon: 'manage_accounts',
                            onClick: () =>
                              notify(`Membuka pengaturan peran untuk ${row.nama}`),
                          },
                          {
                            label: 'Edit',
                            icon: 'edit',
                            onClick: () => notify(`Membuka formulir edit ${row.nama}`),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={6}>
                    Tidak ada pengguna yang cocok dengan pencarian atau filter.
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
