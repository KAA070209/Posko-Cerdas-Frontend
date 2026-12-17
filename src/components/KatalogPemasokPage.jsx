import { useMemo, useState } from 'react'
import { pemasokKatalogRows } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const kategoriOptions = ['Semua Kategori', ...Array.from(new Set(pemasokKatalogRows.map((row) => row.kategori)))]
const statusOptions = ['Semua Status', 'Aktif', 'Nonaktif']
const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`

const emptyForm = { nama: '', alamat: '', jarak: '', kategori: 'Makanan', jenis: '', stok: '', harga: '', kapasitas: '', jam: '', status: 'Aktif' }

export default function KatalogPemasokPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(pemasokKatalogRows)
  const [kategori, setKategori] = useState('Semua Kategori')
  const [status, setStatus] = useState('Semua Status')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const summary = useMemo(() => {
    const aktif = rows.filter((row) => row.status === 'Aktif').length
    return [
      { id: 'total', label: 'Total Pemasok UMKM', value: `${rows.length} Usaha`, note: `${aktif} Aktif, ${rows.length - aktif} Nonaktif`, noteTone: 'muted', icon: 'storefront', tone: 'blue' },
      { id: 'komoditas', label: 'Komoditas Terdaftar', value: `${new Set(rows.map((r) => r.jenis)).size} Jenis Barang`, note: 'Dari pemasok terdaftar', noteTone: 'muted', icon: 'inventory_2', tone: 'indigo' },
      { id: 'kapasitas', label: 'Pemasok Aktif', value: `${aktif} Mitra`, note: 'Siap pasok darurat', noteTone: 'muted', icon: 'local_shipping', tone: 'green' },
      { id: 'jarak', label: 'Cakupan Kategori', value: `${new Set(rows.map((r) => r.kategori)).size} Kategori`, note: 'Kategori barang terlayani', noteTone: 'muted', icon: 'location_on', tone: 'amber' },
    ]
  }, [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((row) => {
      const cocokKategori = kategori === 'Semua Kategori' || row.kategori === kategori
      const cocokStatus = status === 'Semua Status' || row.status === status
      const cocokPencarian = !term || [row.nama, row.alamat, row.jenis, row.kategori, row.harga].some((value) => String(value).toLowerCase().includes(term))
      return cocokKategori && cocokStatus && cocokPencarian
    })
  }, [rows, query, kategori, status])

  const close = () => { setModal(null); setError('') }
  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))
  const openAdd = () => { setForm(emptyForm); setError(''); setModal({ mode: 'add' }) }
  const openEdit = (row) => { setForm({ nama: row.nama, alamat: row.alamat, jarak: row.jarak, kategori: row.kategori, jenis: row.jenis, stok: row.stok, harga: row.harga, kapasitas: row.kapasitas, jam: row.jam, status: row.status }); setError(''); setModal({ mode: 'edit', row }) }
  const openItems = (row) => { setForm({ nama: row.nama, alamat: row.alamat, jarak: row.jarak, kategori: row.kategori, jenis: row.jenis, stok: row.stok, harga: row.harga, kapasitas: row.kapasitas, jam: row.jam, status: row.status }); setError(''); setModal({ mode: 'items', row }) }

  const toggleStatus = (row) => {
    const nextStatus = row.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
    setRows((current) => current.map((item) => (item.id === row.id ? { ...item, status: nextStatus } : item)))
    notify(`${row.nama} berhasil ${nextStatus === 'Aktif' ? 'diaktifkan' : 'dinonaktifkan'}`)
  }

  const submit = () => {
    if (!form.nama.trim()) return setError('Nama usaha wajib diisi.')
    if (!form.jenis.trim()) return setError('Jenis barang wajib diisi.')
    if (!form.harga.trim()) return setError('Harga satuan wajib diisi.')
    const payload = { ...form, nama: form.nama.trim(), alamat: form.alamat.trim() || '-', jarak: form.jarak.trim() || '-', jenis: form.jenis.trim(), stok: form.stok.trim() || '-', harga: form.harga.trim(), kapasitas: form.kapasitas.trim() || '-', jam: form.jam.trim() || '-', stokKritis: String(form.stok).trim() === '0' || String(form.stok).toLowerCase().includes('0 liter') }
    if (modal.mode === 'add') {
      const nextId = `UMK-${String(rows.length + 1).padStart(2, '0')}`
      setRows((prev) => [{ id: nextId, ...payload }, ...prev])
      notify(`Pemasok "${payload.nama}" berhasil ditambahkan`)
    } else {
      setRows((prev) => prev.map((r) => (r.id === modal.row.id ? { ...r, ...payload } : r)))
      notify(modal.mode === 'items' ? `Item ${modal.row.nama} berhasil diperbarui` : `Data ${modal.row.nama} berhasil diperbarui`)
    }
    close()
  }

  const handleExport = () => {
    const header = ['ID Mitra', 'Nama Usaha', 'Alamat', 'Jarak', 'Kategori', 'Jenis Barang', 'Stok Tersedia', 'Harga Satuan', 'Kapasitas Harian', 'Jam Layanan', 'Status']
    const lines = [header, ...filtered.map((row) => [row.id, row.nama, row.alamat, row.jarak, row.kategori, row.jenis, row.stok, row.harga, row.kapasitas, row.jam, row.status])]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'katalog-pemasok-umkm.csv'
    document.body.appendChild(link); link.click(); document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} pemasok diekspor ke CSV`)
  }

  const kategoriChoices = Array.from(new Set([...kategoriOptions.filter((k) => k !== 'Semua Kategori'), form.kategori].filter(Boolean)))

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Kelola Katalog Pemasok UMKM</h1>
          <p className="page-subtitle">Pengelolaan daftar usaha lokal, ketersediaan stok, harga satuan, kapasitas harian, dan jam layanan untuk pengadaan darurat.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}><Icon name="download" size={18} weight={480} />Ekspor CSV</button>
          <button type="button" className="btn btn-primary" onClick={openAdd}><Icon name="storefront" size={19} weight={500} />Tambah Pemasok UMKM</button>
        </div>
      </div>

      <section className="stats-grid">{summary.map((stat) => (<StatCard key={stat.id} stat={stat} />))}</section>

      <section className="panel catalog-filters">
        <label className="field catalog-search"><span className="field-label">Cari Nama Usaha atau Barang</span><span className="input-icon"><Icon name="search" size={18} weight={460} /><input className="input" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="Contoh: Depot Air, Nasi Kotak, Selimut..." /></span></label>
        <label className="field"><span className="field-label">Kategori</span><select className="select" value={kategori} onChange={(e) => setKategori(e.target.value)}>{kategoriOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Status</span><select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>{statusOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
      </section>

      <section className="panel table-panel">
        <div className="table-scroll">
          <table className="data-table catalog-table">
            <thead><tr><th>Nama Usaha &amp; Lokasi</th><th>Jenis Barang</th><th>Stok Tersedia</th><th>Harga Satuan</th><th>Kapasitas Harian</th><th>Jam Layanan</th><th>Status</th><th className="col-actions">Aksi</th></tr></thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="catalog-name"><p className="catalog-supplier">{row.nama}</p><p className="catalog-location"><Icon name="location_on" size={15} weight={440} />{row.alamat} • {row.jarak}</p></td>
                  <td>{row.jenis}</td>
                  <td className={row.stokKritis ? 'catalog-stock is-empty' : 'catalog-stock'}>{row.stok}</td>
                  <td>{row.harga}</td>
                  <td>{row.kapasitas}</td>
                  <td>{row.jam}</td>
                  <td><StatusPill status={row.status} /></td>
                  <td className="col-actions">
                    <ActionMenu label={`Aksi ${row.nama}`} items={[
                      { label: 'Edit', icon: 'edit', onClick: () => openEdit(row) },
                      { label: 'Kelola Item', icon: 'inventory_2', onClick: () => openItems(row) },
                      { label: row.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan', icon: row.status === 'Aktif' ? 'block' : 'check_circle', danger: row.status === 'Aktif', onClick: () => toggleStatus(row) },
                    ]} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (<tr><td className="empty-state" colSpan={8}>Tidak ada pemasok yang cocok dengan pencarian atau filter.</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="table-note"><Icon name="info" size={17} weight={420} />Pemasok dengan status Nonaktif tidak muncul dalam pencocokan otomatis Agen AI saat pengadaan darurat.</p>
      </section>

      <Modal open={modal?.mode === 'add' || modal?.mode === 'edit' || modal?.mode === 'items'} title={modal?.mode === 'add' ? 'Tambah Pemasok UMKM' : modal?.mode === 'items' ? 'Kelola Item Pemasok' : 'Edit Pemasok UMKM'} description={modal?.mode === 'add' ? 'Daftarkan mitra UMKM lokal baru.' : `Perbarui data ${modal?.row?.nama || ''}.`} icon="storefront" onClose={close} width={700}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" onClick={submit}><Icon name="save" size={18} weight={520} />Simpan</button></>}>
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            <label className="field field-full"><span className="field-label">Nama Usaha *</span><input className="input" value={form.nama} onChange={(e) => setField('nama', e.target.value)} placeholder="Contoh: Depot Air Sumber Jaya" /></label>
            <label className="field"><span className="field-label">Alamat</span><input className="input" value={form.alamat} onChange={(e) => setField('alamat', e.target.value)} placeholder="Alamat/lokasi" /></label>
            <label className="field"><span className="field-label">Jarak</span><input className="input" value={form.jarak} onChange={(e) => setField('jarak', e.target.value)} placeholder="Contoh: 3,0 km" /></label>
            <label className="field"><span className="field-label">Kategori</span><input className="input" list="kategori-umkm-list" value={form.kategori} onChange={(e) => setField('kategori', e.target.value)} /><datalist id="kategori-umkm-list">{kategoriChoices.map((c) => <option key={c} value={c} />)}</datalist></label>
            <label className="field"><span className="field-label">Status</span><select className="select" value={form.status} onChange={(e) => setField('status', e.target.value)}><option value="Aktif">Aktif</option><option value="Nonaktif">Nonaktif</option></select></label>
            <label className="field"><span className="field-label">Jenis Barang *</span><input className="input" value={form.jenis} onChange={(e) => setField('jenis', e.target.value)} placeholder="Contoh: Air Minum" /></label>
            <label className="field"><span className="field-label">Stok Tersedia</span><input className="input" value={form.stok} onChange={(e) => setField('stok', e.target.value)} placeholder="Contoh: 1.200 Liter" /></label>
            <label className="field"><span className="field-label">Harga Satuan *</span><input className="input" value={form.harga} onChange={(e) => setField('harga', e.target.value)} placeholder="Contoh: Rp 500 / liter" /></label>
            <label className="field"><span className="field-label">Kapasitas Harian</span><input className="input" value={form.kapasitas} onChange={(e) => setField('kapasitas', e.target.value)} placeholder="Contoh: 1.000 L/hari" /></label>
            <label className="field field-full"><span className="field-label">Jam Layanan</span><input className="input" value={form.jam} onChange={(e) => setField('jam', e.target.value)} placeholder="Contoh: 06.00 - 22.00" /></label>
          </div>
        </div>
      </Modal>
    </>
  )
}
