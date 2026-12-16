import { useMemo, useState } from 'react'
import { poskoManajemenRows } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const statusOptions = ['Semua', 'Aktif', 'Siaga']
const tugasOptions = ['Semua', 'Tugas Aktif', 'Tanpa Tugas']
const sortOptions = [
  'Nama (A-Z)',
  'Nama (Z-A)',
  'Kapasitas Terbesar',
  'Dana Awal Terbesar',
]

const rupiah = (value) => `Rp ${value.toLocaleString('id-ID')}`
const angka = (value) => value.toLocaleString('id-ID')
const koordinat = (row) => `${row.lat}, ${row.lng}`
const okupansi = (row) => Math.round((row.terisi / row.kapasitas) * 100)

const okupansiTone = (row) => {
  const persen = okupansi(row)
  if (persen === 0) return 'empty'
  if (persen >= 75) return 'warning'
  return 'info'
}

export default function ManajemenPoskoPage({ query, onQueryChange, notify }) {
  const [status, setStatus] = useState('Semua')
  const [tugas, setTugas] = useState('Semua')
  const [urutan, setUrutan] = useState('Nama (A-Z)')

  const summary = useMemo(() => {
    const aktif = poskoManajemenRows.filter((row) => row.status === 'Aktif').length
    const siaga = poskoManajemenRows.length - aktif
    const kapasitas = poskoManajemenRows.reduce((total, row) => total + row.kapasitas, 0)
    const terisi = poskoManajemenRows.reduce((total, row) => total + row.terisi, 0)
    const dana = poskoManajemenRows.reduce((total, row) => total + row.danaAwal, 0)
    const tugasAktif = poskoManajemenRows.filter((row) => row.tugasAktif).length

    return [
      {
        id: 'total',
        label: 'Total Posko Terdaftar',
        value: `${poskoManajemenRows.length} Posko`,
        chips: [
          { label: `${aktif} Aktif`, tone: 'success' },
          { label: `${siaga} Siaga`, tone: 'neutral' },
        ],
        icon: 'home',
        tone: 'blue',
      },
      {
        id: 'kapasitas',
        label: 'Total Kapasitas Tampung',
        value: `${angka(kapasitas)} Orang`,
        note: `Terisi ${Math.round((terisi / kapasitas) * 100)}% (${angka(terisi)} pengungsi)`,
        noteTone: 'muted',
        icon: 'groups',
        tone: 'indigo',
      },
      {
        id: 'dana',
        label: 'Total Alokasi Dana Awal',
        value: rupiah(dana),
        note: 'Tersedia untuk operasional posko',
        noteTone: 'muted',
        icon: 'account_balance_wallet',
        tone: 'green',
      },
      {
        id: 'tugas',
        label: 'Tugas Distribusi Aktif',
        value: `${tugasAktif} Posko`,
        note: 'Sedang bertugas, dilindungi dari penghapusan',
        noteTone: 'warning',
        icon: 'local_shipping',
        tone: 'amber',
      },
    ]
  }, [])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const rows = poskoManajemenRows.filter((row) => {
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokTugas =
        tugas === 'Semua' ||
        (tugas === 'Tugas Aktif' ? row.tugasAktif : !row.tugasAktif)
      const cocokPencarian =
        !term ||
        [row.nama, row.id, row.penanggungJawab, koordinat(row)].some((value) =>
          String(value).toLowerCase().includes(term),
        )
      return cocokStatus && cocokTugas && cocokPencarian
    })

    return rows.sort((a, b) => {
      if (urutan === 'Nama (Z-A)') return b.nama.localeCompare(a.nama, 'id')
      if (urutan === 'Kapasitas Terbesar') return b.kapasitas - a.kapasitas
      if (urutan === 'Dana Awal Terbesar') return b.danaAwal - a.danaAwal
      return a.nama.localeCompare(b.nama, 'id')
    })
  }, [query, status, tugas, urutan])

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Manajemen Posko</h1>
          <p className="page-subtitle">
            Pengelolaan data posko, koordinat lokasi, kapasitas pengungsi, penanggung jawab,
            dan alokasi dana awal.
          </p>
        </div>
        <div className="page-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => notify('Membuka peta sebaran posko')}
          >
            <Icon name="map" size={18} weight={480} />
            Lihat Peta Posko
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => notify('Membuka formulir Tambah Posko')}
          >
            <Icon name="add" size={19} weight={600} />
            Tambah Posko
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel posko-filters">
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
          <span className="field-label">Tugas Distribusi</span>
          <select
            className="select"
            value={tugas}
            onChange={(event) => setTugas(event.target.value)}
          >
            {tugasOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Urutkan</span>
          <select
            className="select"
            value={urutan}
            onChange={(event) => setUrutan(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Cari Posko / Penanggung Jawab</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input
              className="input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Nama posko, ID, atau PJ..."
            />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head posko-panel-head">
          <h2 className="panel-title">Daftar Posko</h2>
          <span className="posko-panel-meta">
            Menampilkan {filtered.length} dari {poskoManajemenRows.length} posko
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table posko-table">
            <thead>
              <tr>
                <th>Nama Posko &amp; ID</th>
                <th>Koordinat (Lat, Lng)</th>
                <th>Penanggung Jawab</th>
                <th>Kapasitas &amp; Okupansi</th>
                <th>Dana Awal &amp; Sisa Dana</th>
                <th>Status</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const persen = okupansi(row)
                const tone = okupansiTone(row)
                return (
                  <tr key={row.id}>
                    <td className="posko-name-cell">
                      <p className="posko-name">{row.nama}</p>
                      <p className="posko-id">{row.id}</p>
                    </td>
                    <td className="posko-coord">{koordinat(row)}</td>
                    <td className="posko-pj">{row.penanggungJawab}</td>
                    <td className="posko-capacity">
                      <div className="posko-capacity-top">
                        <span className="posko-capacity-value">
                          {angka(row.kapasitas)} Orang
                        </span>
                        <span className="posko-capacity-percent">{persen}% terisi</span>
                      </div>
                      <div className="posko-bar">
                        <span
                          className={`posko-bar-fill is-${tone}`}
                          style={{ width: `${persen}%` }}
                        />
                      </div>
                    </td>
                    <td className="posko-fund">
                      <p className="posko-fund-total">{rupiah(row.danaAwal)}</p>
                      <p className="posko-fund-left">Sisa {rupiah(row.sisaDana)}</p>
                    </td>
                    <td>
                      <div className="posko-status-stack">
                        <StatusPill status={row.status} />
                        {row.tugasAktif && (
                          <span className="pill pill-task">
                            <Icon name="local_shipping" size={14} filled weight={500} />
                            Tugas Aktif
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="col-actions">
                      <ActionMenu
                        label={`Aksi ${row.nama}`}
                        items={[
                          {
                            label: 'Edit',
                            icon: 'edit',
                            onClick: () => notify(`Membuka formulir edit ${row.nama}`),
                          },
                          {
                            label: 'Lihat Stok',
                            icon: 'inventory_2',
                            onClick: () => notify(`Membuka stok logistik ${row.nama}`),
                          },
                          {
                            label: 'Hapus',
                            icon: 'delete',
                            danger: true,
                            disabled: row.tugasAktif,
                            title: row.tugasAktif
                              ? 'Tidak dapat dihapus karena tugas distribusi aktif'
                              : `Hapus ${row.nama}`,
                            onClick: () => notify(`Konfirmasi penghapusan ${row.nama}`),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={7}>
                    Tidak ada posko yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          <Icon name="info" size={17} weight={420} />
          Posko dengan status tugas distribusi aktif tidak dapat dihapus demi menjaga
          integritas data operasional dan jejak audit.
        </p>
      </section>
    </>
  )
}
