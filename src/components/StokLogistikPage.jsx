import { useMemo, useState } from 'react'
import { stokLogistikRows, stokLogistikTotal, stokMutasiRows } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const poskoOptions = [
  'Semua Posko',
  ...Array.from(new Set(stokLogistikRows.map((row) => row.posko))),
]

const kategoriOptions = [
  'Semua',
  ...Array.from(new Set(stokLogistikRows.map((row) => row.kategori))),
]

const statusOptions = ['Semua', 'Aman', 'Perlu Perhatian', 'Kritis']

const summary = [
  {
    id: 'jenis',
    label: 'Jenis Barang',
    value: '5 Jenis Barang',
    note: 'Air, Makanan, Selimut, Obat, Tenda',
    noteTone: 'muted',
    icon: 'inventory_2',
    tone: 'blue',
  },
  {
    id: 'total',
    label: 'Total Stok',
    value: '2.480 Unit',
    note: 'Tersebar di 4 posko aktif',
    noteTone: 'muted',
    icon: 'layers',
    tone: 'indigo',
  },
  {
    id: 'kritis',
    label: 'Item Kritis',
    value: '3 Item Kritis',
    note: 'Perlu diisi ulang / pengadaan UMKM',
    noteTone: 'danger',
    icon: 'warning',
    tone: 'danger',
  },
  {
    id: 'kedaluwarsa',
    label: 'Mendekati Kedaluwarsa',
    value: '2 Batch (< 30 Hari)',
    note: 'Prioritas makanan & obat',
    noteTone: 'warning',
    icon: 'schedule',
    tone: 'amber',
  },
]

const levelTone = (row) => {
  if (row.status === 'Kritis') return 'danger'
  if (row.status === 'Perlu Perhatian') return 'warning'
  return 'success'
}

const mutasiTone = (tipe) => {
  if (tipe === 'Masuk') return 'success'
  if (tipe === 'Penyesuaian') return 'info'
  return 'danger'
}

const mutasiIcon = (tipe) => {
  if (tipe === 'Masuk') return 'check_circle'
  if (tipe === 'Penyesuaian') return 'tune'
  return 'error'
}

const csvCell = (value) => `"${String(value).replace(/"/g, '""')}"`

export default function StokLogistikPage({ query, onQueryChange, notify }) {
  const [posko, setPosko] = useState('Semua Posko')
  const [kategori, setKategori] = useState('Semua')
  const [status, setStatus] = useState('Semua')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return stokLogistikRows.filter((row) => {
      const cocokPosko = posko === 'Semua Posko' || row.posko === posko
      const cocokKategori = kategori === 'Semua' || row.kategori === kategori
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokPencarian =
        !term ||
        [row.nama, row.kategori, row.posko, row.jumlah, row.status].some((value) =>
          String(value).toLowerCase().includes(term),
        )
      return cocokPosko && cocokKategori && cocokStatus && cocokPencarian
    })
  }, [query, posko, kategori, status])

  const handleExport = () => {
    const header = [
      'Nama Barang',
      'Kategori',
      'Posko',
      'Jumlah Stok',
      'Level Stok (%)',
      'Ambang Minimum',
      'Kedaluwarsa',
      'Status',
    ]
    const lines = [
      header,
      ...filtered.map((row) => [
        row.nama,
        row.kategori,
        row.posko,
        row.jumlah,
        `${row.level}%`,
        row.ambang,
        row.kedaluwarsa,
        row.status,
      ]),
    ]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stok-logistik.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} stok diekspor ke CSV`)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Stok Logistik</h1>
          <p className="page-subtitle">
            Pantau level stok, ambang minimum, dan kedaluwarsa di setiap posko.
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
            onClick={() => notify('Membuka formulir Tambah Barang Baru')}
          >
            <Icon name="add" size={19} weight={600} />
            Tambah Barang Baru
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel stok-filters">
        <label className="field">
          <span className="field-label">Posko</span>
          <select
            className="select"
            value={posko}
            onChange={(event) => setPosko(event.target.value)}
          >
            {poskoOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Kategori</span>
          <select
            className="select"
            value={kategori}
            onChange={(event) => setKategori(event.target.value)}
          >
            {kategoriOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Status Stok</span>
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
          <span className="field-label">Cari Nama Barang</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input
              className="input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Nama barang..."
            />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head stok-panel-head">
          <h2 className="panel-title">Stok Logistik Per Posko</h2>
          <span className="stok-panel-meta">
            Menampilkan {filtered.length} dari {stokLogistikTotal} stok
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table stok-table">
            <thead>
              <tr>
                <th>Barang</th>
                <th>Posko</th>
                <th>Level Stok</th>
                <th>Ambang</th>
                <th>Kedaluwarsa</th>
                <th>Status</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const tone = levelTone(row)
                return (
                  <tr key={row.id}>
                    <td className="stok-item">
                      <p className="stok-item-name">{row.nama}</p>
                      <p className="stok-item-category">{row.kategori}</p>
                    </td>
                    <td className="stok-posko">{row.posko}</td>
                    <td className="stok-level">
                      <div className="stok-level-top">
                        <span className={`stok-level-value is-${tone}`}>{row.jumlah}</span>
                        <span className="stok-level-percent">{row.level}%</span>
                      </div>
                      <div className="stok-bar">
                        <span
                          className={`stok-bar-fill is-${tone}`}
                          style={{ width: `${row.level}%` }}
                        />
                      </div>
                    </td>
                    <td className="stok-ambang">{row.ambang}</td>
                    <td
                      className={`stok-expiry ${
                        row.kedaluwarsa !== '-' ? 'is-warning' : 'is-empty'
                      }`}
                    >
                      {row.kedaluwarsa}
                    </td>
                    <td>
                      <StatusPill
                        status={row.status}
                        withIcon={row.status !== 'Perlu Perhatian'}
                      />
                    </td>
                    <td className="col-actions">
                      <ActionMenu
                        label={`Aksi ${row.nama}`}
                        items={[
                          {
                            label: 'Update',
                            icon: 'edit',
                            onClick: () =>
                              notify(`Membuka formulir Update stok ${row.nama}`),
                          },
                          {
                            label: 'Riwayat',
                            icon: 'history',
                            onClick: () =>
                              notify(`Membuka riwayat ${row.nama} di ${row.posko}`),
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
                    Tidak ada stok yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-head stok-panel-head stok-history-head">
          <h2 className="panel-title stok-history-title">
            <Icon name="layers" size={19} weight={500} />
            Riwayat Mutasi Stok
          </h2>
          <span className="stok-history-count">{stokMutasiRows.length} mutasi terakhir</span>
        </div>
        <div className="table-scroll">
          <table className="data-table stok-history-table">
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Barang</th>
                <th>Tipe</th>
                <th>Jumlah</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {stokMutasiRows.map((row) => (
                <tr key={row.id}>
                  <td className="stok-history-time">{row.waktu}</td>
                  <td className="stok-item">
                    <p className="stok-item-name">{row.barang}</p>
                    <p className="stok-item-category">{row.posko}</p>
                  </td>
                  <td>
                    <span className={`pill pill-${mutasiTone(row.tipe)}`}>
                      <Icon name={mutasiIcon(row.tipe)} size={14} filled weight={500} />
                      {row.tipe}
                    </span>
                  </td>
                  <td
                    className={`stok-history-amount ${
                      row.tipe === 'Masuk'
                        ? 'is-in'
                        : row.tipe === 'Penyesuaian'
                          ? 'is-adjust'
                          : 'is-out'
                    }`}
                  >
                    {row.jumlah}
                  </td>
                  <td className="stok-history-note">{row.keterangan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          <Icon name="info" size={17} weight={420} />
          Setiap perubahan stok tercatat permanen pada jejak audit dan tidak dapat diubah.
        </p>
      </section>
    </>
  )
}
