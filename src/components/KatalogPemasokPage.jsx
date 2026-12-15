import { useMemo, useState } from 'react'
import { pemasokKatalogRows } from '../data.js'
import Icon from './Icon.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const kategoriOptions = [
  'Semua Kategori',
  ...Array.from(new Set(pemasokKatalogRows.map((row) => row.kategori))),
]

const statusOptions = ['Semua Status', 'Aktif', 'Nonaktif']

const csvCell = (value) => `"${String(value).replace(/"/g, '""')}"`

export default function KatalogPemasokPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(pemasokKatalogRows)
  const [kategori, setKategori] = useState('Semua Kategori')
  const [status, setStatus] = useState('Semua Status')

  const summary = useMemo(() => {
    const aktif = rows.filter((row) => row.status === 'Aktif').length
    return [
      {
        id: 'total',
        label: 'Total Pemasok UMKM',
        value: `${rows.length} Usaha`,
        note: `${aktif} Aktif, ${rows.length - aktif} Nonaktif`,
        noteTone: 'muted',
        icon: 'storefront',
        tone: 'blue',
      },
      {
        id: 'komoditas',
        label: 'Komoditas Terdaftar',
        value: '14 Jenis Barang',
        note: 'Air, Makanan, Selimut, Obat',
        noteTone: 'muted',
        icon: 'inventory_2',
        tone: 'indigo',
      },
      {
        id: 'kapasitas',
        label: 'Kapasitas Harian',
        value: '1.850 Unit/Hari',
        note: 'Siap pasok darurat',
        noteTone: 'muted',
        icon: 'local_shipping',
        tone: 'green',
      },
      {
        id: 'jarak',
        label: 'Rata-rata Jarak',
        value: '3,2 km',
        note: 'Radius Kecamatan Fiktif',
        noteTone: 'muted',
        icon: 'location_on',
        tone: 'amber',
      },
    ]
  }, [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((row) => {
      const cocokKategori = kategori === 'Semua Kategori' || row.kategori === kategori
      const cocokStatus = status === 'Semua Status' || row.status === status
      const cocokPencarian =
        !term ||
        [row.nama, row.alamat, row.jenis, row.kategori, row.harga].some((value) =>
          String(value).toLowerCase().includes(term),
        )
      return cocokKategori && cocokStatus && cocokPencarian
    })
  }, [rows, query, kategori, status])

  const toggleStatus = (row) => {
    const nextStatus = row.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
    setRows((current) =>
      current.map((item) => (item.id === row.id ? { ...item, status: nextStatus } : item)),
    )
    notify(`${row.nama} berhasil ${nextStatus === 'Aktif' ? 'diaktifkan' : 'dinonaktifkan'}`)
  }

  const handleExport = () => {
    const header = [
      'ID Mitra',
      'Nama Usaha',
      'Alamat',
      'Jarak',
      'Kategori',
      'Jenis Barang',
      'Stok Tersedia',
      'Harga Satuan',
      'Kapasitas Harian',
      'Jam Layanan',
      'Status',
    ]
    const lines = [
      header,
      ...filtered.map((row) => [
        row.id,
        row.nama,
        row.alamat,
        row.jarak,
        row.kategori,
        row.jenis,
        row.stok,
        row.harga,
        row.kapasitas,
        row.jam,
        row.status,
      ]),
    ]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'katalog-pemasok-umkm.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} pemasok diekspor ke CSV`)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Kelola Katalog Pemasok UMKM</h1>
          <p className="page-subtitle">
            Pengelolaan daftar usaha lokal, ketersediaan stok, harga satuan, kapasitas harian,
            dan jam layanan untuk pengadaan darurat.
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
            onClick={() => notify('Membuka formulir Tambah Pemasok UMKM')}
          >
            <Icon name="storefront" size={19} weight={500} />
            Tambah Pemasok UMKM
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="panel catalog-filters">
        <label className="field catalog-search">
          <span className="field-label">Cari Nama Usaha atau Barang</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input
              className="input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Contoh: Depot Air, Nasi Kotak, Selimut..."
            />
          </span>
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
      </section>

      <section className="panel table-panel">
        <div className="table-scroll">
          <table className="data-table catalog-table">
            <thead>
              <tr>
                <th>Nama Usaha &amp; Lokasi</th>
                <th>Jenis Barang</th>
                <th>Stok Tersedia</th>
                <th>Harga Satuan</th>
                <th>Kapasitas Harian</th>
                <th>Jam Layanan</th>
                <th>Status</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="catalog-name">
                    <p className="catalog-supplier">{row.nama}</p>
                    <p className="catalog-location">
                      <Icon name="location_on" size={15} weight={440} />
                      {row.alamat} · {row.jarak}
                    </p>
                  </td>
                  <td>{row.jenis}</td>
                  <td className={row.stokKritis ? 'catalog-stock is-empty' : 'catalog-stock'}>
                    {row.stok}
                  </td>
                  <td>{row.harga}</td>
                  <td>{row.kapasitas}</td>
                  <td>{row.jam}</td>
                  <td>
                    <StatusPill status={row.status} />
                  </td>
                  <td className="col-actions">
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => notify(`Membuka formulir edit ${row.nama}`)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm btn-info"
                        onClick={() => notify(`Membuka kelola item untuk ${row.nama}`)}
                      >
                        Kelola Item
                      </button>
                      <button
                        type="button"
                        className={`btn btn-outline btn-sm ${
                          row.status === 'Aktif' ? 'btn-danger' : 'btn-success'
                        }`}
                        onClick={() => toggleStatus(row)}
                      >
                        {row.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={8}>
                    Tidak ada pemasok yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="table-note">
          <Icon name="info" size={17} weight={420} />
          Pemasok dengan status Nonaktif tidak muncul dalam pencocokan otomatis Agen AI saat
          pengadaan darurat.
        </p>
      </section>
    </>
  )
}
