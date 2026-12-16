import { useMemo, useState } from 'react'
import { relawanManajemenRows, relawanManajemenTotal } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const peranOptions = [
  'Semua Peran',
  ...Array.from(new Set(relawanManajemenRows.map((row) => row.peran))),
]

const statusOptions = ['Semua', 'Bertugas', 'Tersedia', 'Siaga']

const poskoOptions = [
  'Semua Posko',
  ...Array.from(new Set(relawanManajemenRows.map((row) => row.posko))),
]

const sortOptions = ['Nama (A-Z)', 'Nama (Z-A)', 'Terakhir Aktif']

export default function RelawanPage({ query, onQueryChange, notify }) {
  const [peran, setPeran] = useState('Semua Peran')
  const [status, setStatus] = useState('Semua')
  const [posko, setPosko] = useState('Semua Posko')
  const [urutan, setUrutan] = useState('Nama (A-Z)')

  const summary = useMemo(() => {
    const bertugas = relawanManajemenRows.filter((row) => row.status === 'Bertugas').length
    const tersedia = relawanManajemenRows.filter((row) => row.status === 'Tersedia').length
    const siaga = relawanManajemenRows.filter((row) => row.status === 'Siaga').length
    const poskoTerlayani = new Set(relawanManajemenRows.map((row) => row.posko)).size
    return [
      {
        id: 'total',
        label: 'Total Relawan Terdaftar',
        value: `${relawanManajemenTotal} Relawan`,
        chips: [
          { label: `${bertugas} Bertugas`, tone: 'info' },
          { label: `${tersedia} Tersedia`, tone: 'success' },
        ],
        icon: 'groups',
        tone: 'blue',
      },
      {
        id: 'bertugas',
        label: 'Sedang Bertugas',
        value: `${bertugas} Relawan`,
        note: 'Aktif pada tugas distribusi/layanan',
        noteTone: 'muted',
        icon: 'assignment_ind',
        tone: 'indigo',
      },
      {
        id: 'tersedia',
        label: 'Tersedia & Siaga',
        value: `${tersedia + siaga} Relawan`,
        note: `${tersedia} tersedia, ${siaga} siaga`,
        noteTone: 'muted',
        icon: 'person_check',
        tone: 'green',
      },
      {
        id: 'sebaran',
        label: 'Posko Terlayani',
        value: `${poskoTerlayani} Posko`,
        note: 'Relawan tersebar di seluruh sektor',
        noteTone: 'muted',
        icon: 'location_on',
        tone: 'amber',
      },
    ]
  }, [])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const rows = relawanManajemenRows.filter((row) => {
      const cocokPeran = peran === 'Semua Peran' || row.peran === peran
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokPosko = posko === 'Semua Posko' || row.posko === posko
      const cocokPencarian =
        !term ||
        [row.nama, row.kontak, row.peran, row.posko, row.keahlian, row.id].some((value) =>
          String(value).toLowerCase().includes(term),
        )
      return cocokPeran && cocokStatus && cocokPosko && cocokPencarian
    })

    return rows.sort((a, b) => {
      if (urutan === 'Nama (Z-A)') return b.nama.localeCompare(a.nama, 'id')
      if (urutan === 'Terakhir Aktif') return b.terakhirAktif.localeCompare(a.terakhirAktif, 'id')
      return a.nama.localeCompare(b.nama, 'id')
    })
  }, [query, peran, status, posko, urutan])

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Manajemen Relawan</h1>
          <p className="page-subtitle">
            Pengelolaan data relawan, penugasan per posko, status ketersediaan, dan kontak
            untuk koordinasi lapangan.
          </p>
        </div>
        <div className="page-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => notify('Membuka formulir Tambah Relawan')}
          >
            <Icon name="person_add" size={19} weight={500} />
            Tambah Relawan
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel relawan-filters">
        <label className="field">
          <span className="field-label">Peran</span>
          <select className="select" value={peran} onChange={(event) => setPeran(event.target.value)}>
            {peranOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Status</span>
          <select className="select" value={status} onChange={(event) => setStatus(event.target.value)}>
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Posko Tugas</span>
          <select className="select" value={posko} onChange={(event) => setPosko(event.target.value)}>
            {poskoOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Urutkan</span>
          <select className="select" value={urutan} onChange={(event) => setUrutan(event.target.value)}>
            {sortOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Cari Relawan</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input
              className="input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Nama, peran, posko, atau kontak..."
            />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head relawan-panel-head">
          <h2 className="panel-title">Daftar Relawan</h2>
          <span className="relawan-panel-meta">
            Menampilkan {filtered.length} dari {relawanManajemenTotal} relawan
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table relawan-table">
            <thead>
              <tr>
                <th>Nama &amp; Kontak</th>
                <th>Peran &amp; Keahlian</th>
                <th>Posko Tugas</th>
                <th>Status</th>
                <th>Terakhir Aktif</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="relawan-name-cell">
                    <p className="relawan-name">{row.nama}</p>
                    <p className="relawan-contact">
                      <Icon name="call" size={14} weight={460} />
                      {row.kontak}
                    </p>
                  </td>
                  <td className="relawan-role-cell">
                    <p className="relawan-role">{row.peran}</p>
                    <p className="relawan-skill">{row.keahlian}</p>
                  </td>
                  <td className="relawan-posko">{row.posko}</td>
                  <td>
                    <div className="relawan-status-stack">
                      <StatusPill status={row.status} />
                      {row.tugasAktif && (
                        <span className="pill pill-task">
                          <Icon name="assignment" size={14} filled weight={500} />
                          Tugas Aktif
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="relawan-last">{row.terakhirAktif}</td>
                  <td className="col-actions">
                    <ActionMenu
                      label={`Aksi ${row.nama}`}
                      items={[
                        {
                          label: 'Lihat Detail',
                          icon: 'visibility',
                          onClick: () => notify(`Membuka detail relawan ${row.nama}`),
                        },
                        {
                          label: 'Edit',
                          icon: 'edit',
                          onClick: () => notify(`Membuka formulir edit ${row.nama}`),
                        },
                        {
                          label: 'Hapus',
                          icon: 'delete',
                          danger: true,
                          disabled: row.tugasAktif,
                          title: row.tugasAktif
                            ? 'Tidak dapat dihapus karena relawan sedang bertugas'
                            : `Hapus ${row.nama}`,
                          onClick: () => notify(`Konfirmasi penghapusan ${row.nama}`),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={6}>
                    Tidak ada relawan yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          <Icon name="info" size={17} weight={420} />
          Relawan dengan status bertugas pada distribusi aktif tidak dapat dihapus sebelum tugas
          selesai, demi menjaga jejak operasi.
        </p>
      </section>
    </>
  )
}
