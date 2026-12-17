import { useMemo, useState } from 'react'
import { stokLogistikRows, stokLogistikTotal, stokMutasiRows } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const poskoOptions = ['Semua Posko', ...Array.from(new Set(stokLogistikRows.map((row) => row.posko)))]
const kategoriOptions = ['Semua', ...Array.from(new Set(stokLogistikRows.map((row) => row.kategori)))]
const statusOptions = ['Semua', 'Aman', 'Perlu Perhatian', 'Kritis']

const summaryCards = (rows) => {
  const totalUnit = rows.reduce((n, r) => n + (parseInt(String(r.jumlah).replace(/\D/g, ''), 10) || 0), 0)
  const kritis = rows.filter((r) => r.status === 'Kritis').length
  const exp = rows.filter((r) => r.kedaluwarsa && r.kedaluwarsa !== '-').length
  const jenis = new Set(rows.map((r) => r.kategori)).size
  return [
    { id: 'jenis', label: 'Jenis Barang', value: `${jenis} Kategori`, note: 'Kategori stok terdaftar', noteTone: 'muted', icon: 'inventory_2', tone: 'blue' },
    { id: 'total', label: 'Total Item Tercatat', value: `${rows.length} Item`, note: `Tersebar di ${new Set(rows.map((r) => r.posko)).size} posko`, noteTone: 'muted', icon: 'layers', tone: 'indigo' },
    { id: 'kritis', label: 'Item Kritis', value: `${kritis} Item Kritis`, note: kritis ? 'Perlu diisi ulang / pengadaan' : 'Tidak ada item kritis', noteTone: kritis ? 'danger' : 'success', icon: 'warning', tone: 'danger' },
    { id: 'kedaluwarsa', label: 'Mendekati Kedaluwarsa', value: `${exp} Batch`, note: 'Perlu diprioritaskan', noteTone: exp ? 'warning' : 'muted', icon: 'schedule', tone: 'amber' },
  ]
}

const levelTone = (row) => (row.status === 'Kritis' ? 'danger' : row.status === 'Perlu Perhatian' ? 'warning' : 'success')
const mutasiTone = (tipe) => (tipe === 'Masuk' ? 'success' : tipe === 'Penyesuaian' ? 'info' : 'danger')
const mutasiIcon = (tipe) => (tipe === 'Masuk' ? 'check_circle' : tipe === 'Penyesuaian' ? 'tune' : 'error')
const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`

const emptyForm = { nama: '', kategori: 'Pangan & Air', posko: '', jumlah: '', ambang: '', kedaluwarsa: '-', level: 100, status: 'Aman' }

function calcStatus(level) {
  const n = Number(level)
  if (n <= 25) return 'Kritis'
  if (n <= 60) return 'Perlu Perhatian'
  return 'Aman'
}

export default function StokLogistikPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(stokLogistikRows)
  const [mutasi, setMutasi] = useState(stokMutasiRows)
  const [posko, setPosko] = useState('Semua Posko')
  const [kategori, setKategori] = useState('Semua')
  const [status, setStatus] = useState('Semua')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const summary = useMemo(() => summaryCards(rows), [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((row) => {
      const cocokPosko = posko === 'Semua Posko' || row.posko === posko
      const cocokKategori = kategori === 'Semua' || row.kategori === kategori
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokPencarian = !term || [row.nama, row.kategori, row.posko, row.jumlah, row.status].some((v) => String(v).toLowerCase().includes(term))
      return cocokPosko && cocokKategori && cocokStatus && cocokPencarian
    })
  }, [query, posko, kategori, status, rows])

  const close = () => { setModal(null); setError('') }
  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))

  const openAdd = () => { setForm(emptyForm); setError(''); setModal({ mode: 'add' }) }
  const openEdit = (row) => { setForm({ nama: row.nama, kategori: row.kategori, posko: row.posko, jumlah: row.jumlah, ambang: row.ambang, kedaluwarsa: row.kedaluwarsa, level: row.level, status: row.status }); setError(''); setModal({ mode: 'edit', row }) }
  const openHistory = (row) => setModal({ mode: 'history', row })

  const submit = () => {
    if (!form.nama.trim()) return setError('Nama barang wajib diisi.')
    if (!form.posko.trim()) return setError('Posko wajib diisi.')
    if (!form.jumlah.trim()) return setError('Jumlah stok wajib diisi.')
    const level = Math.max(0, Math.min(100, Number(form.level || 0)))
    const payload = { nama: form.nama.trim(), kategori: form.kategori, posko: form.posko.trim(), jumlah: form.jumlah.trim(), ambang: form.ambang.trim() || '-', kedaluwarsa: form.kedaluwarsa.trim() || '-', level, status: calcStatus(level) }
    if (modal.mode === 'add') {
      const nextId = `STK-${String(rows.length + 1).padStart(2, '0')}`
      setRows((prev) => [{ id: nextId, ...payload }, ...prev])
      setMutasi((prev) => [{ id: `MUT-${Date.now()}`, waktu: 'Baru saja', barang: payload.nama, posko: payload.posko, tipe: 'Masuk', jumlah: `+${payload.jumlah}`, keterangan: 'Penambahan item stok baru' }, ...prev])
      notify(`Barang "${payload.nama}" berhasil ditambahkan`)
    } else {
      setRows((prev) => prev.map((r) => (r.id === modal.row.id ? { ...r, ...payload } : r)))
      setMutasi((prev) => [{ id: `MUT-${Date.now()}`, waktu: 'Baru saja', barang: payload.nama, posko: payload.posko, tipe: 'Penyesuaian', jumlah: payload.jumlah, keterangan: `Pembaruan data stok ${payload.nama}` }, ...prev])
      notify(`Stok ${modal.row.nama} berhasil diperbarui`)
    }
    close()
  }

  const handleExport = () => {
    const header = ['Nama Barang', 'Kategori', 'Posko', 'Jumlah Stok', 'Level Stok (%)', 'Ambang Minimum', 'Kedaluwarsa', 'Status']
    const lines = [header, ...filtered.map((row) => [row.nama, row.kategori, row.posko, row.jumlah, `${row.level}%`, row.ambang, row.kedaluwarsa, row.status])]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'stok-logistik.csv'
    document.body.appendChild(link); link.click(); document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} stok diekspor ke CSV`)
  }

  const rowHistory = modal?.mode === 'history' ? mutasi.filter((m) => m.barang === modal.row.nama && (m.posko === modal.row.posko || !m.posko)) : []
  const poskoChoices = Array.from(new Set([...poskoOptions.filter((p) => p !== 'Semua Posko'), form.posko].filter(Boolean)))

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Stok Logistik</h1>
          <p className="page-subtitle">Pantau level stok, ambang minimum, dan kedaluwarsa di setiap posko.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}><Icon name="download" size={18} weight={480} />Ekspor CSV</button>
          <button type="button" className="btn btn-primary" onClick={openAdd}><Icon name="add" size={19} weight={600} />Tambah Barang Baru</button>
        </div>
      </div>

      <section className="stats-grid">{summary.map((stat) => (<StatCard key={stat.id} stat={stat} />))}</section>

      <section className="panel stok-filters">
        <label className="field"><span className="field-label">Posko</span><select className="select" value={posko} onChange={(e) => setPosko(e.target.value)}>{poskoOptions.map((o) => (<option key={o} value={o}>{o}</option>))}</select></label>
        <label className="field"><span className="field-label">Kategori</span><select className="select" value={kategori} onChange={(e) => setKategori(e.target.value)}>{kategoriOptions.map((o) => (<option key={o} value={o}>{o}</option>))}</select></label>
        <label className="field"><span className="field-label">Status Stok</span><select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>{statusOptions.map((o) => (<option key={o} value={o}>{o}</option>))}</select></label>
        <label className="field"><span className="field-label">Cari Nama Barang</span><span className="input-icon"><Icon name="search" size={18} weight={460} /><input className="input" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="Nama barang..." /></span></label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head stok-panel-head"><h2 className="panel-title">Stok Logistik Per Posko</h2><span className="stok-panel-meta">Menampilkan {filtered.length} dari {rows.length} stok</span></div>
        <div className="table-scroll">
          <table className="data-table stok-table">
            <thead><tr><th>Barang</th><th>Posko</th><th>Level Stok</th><th>Ambang</th><th>Kedaluwarsa</th><th>Status</th><th className="col-actions">Aksi</th></tr></thead>
            <tbody>
              {filtered.map((row) => {
                const tone = levelTone(row)
                return (
                  <tr key={row.id}>
                    <td className="stok-item"><p className="stok-item-name">{row.nama}</p><p className="stok-item-category">{row.kategori}</p></td>
                    <td className="stok-posko">{row.posko}</td>
                    <td className="stok-level">
                      <div className="stok-level-top"><span className={`stok-level-value is-${tone}`}>{row.jumlah}</span><span className="stok-level-percent">{row.level}%</span></div>
                      <div className="stok-bar"><span className={`stok-bar-fill is-${tone}`} style={{ width: `${row.level}%` }} /></div>
                    </td>
                    <td className="stok-ambang">{row.ambang}</td>
                    <td className={`stok-expiry ${row.kedaluwarsa !== '-' ? 'is-warning' : 'is-empty'}`}>{row.kedaluwarsa}</td>
                    <td><StatusPill status={row.status} withIcon={row.status !== 'Perlu Perhatian'} /></td>
                    <td className="col-actions"><ActionMenu label={`Aksi ${row.nama}`} items={[{ label: 'Update', icon: 'edit', onClick: () => openEdit(row) }, { label: 'Riwayat', icon: 'history', onClick: () => openHistory(row) }]} /></td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (<tr><td className="empty-state" colSpan={7}>Tidak ada stok yang cocok dengan pencarian atau filter.</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-head stok-panel-head stok-history-head"><h2 className="panel-title stok-history-title"><Icon name="layers" size={19} weight={500} />Riwayat Mutasi Stok</h2><span className="stok-history-count">{mutasi.length} mutasi terakhir</span></div>
        <div className="table-scroll">
          <table className="data-table stok-history-table">
            <thead><tr><th>Waktu</th><th>Barang</th><th>Tipe</th><th>Jumlah</th><th>Keterangan</th></tr></thead>
            <tbody>
              {mutasi.map((row) => (
                <tr key={row.id}>
                  <td className="stok-history-time">{row.waktu}</td>
                  <td className="stok-item"><p className="stok-item-name">{row.barang}</p><p className="stok-item-category">{row.posko}</p></td>
                  <td><span className={`pill pill-${mutasiTone(row.tipe)}`}><Icon name={mutasiIcon(row.tipe)} size={14} filled weight={500} />{row.tipe}</span></td>
                  <td className={`stok-history-amount ${row.tipe === 'Masuk' ? 'is-in' : row.tipe === 'Penyesuaian' ? 'is-adjust' : 'is-out'}`}>{row.jumlah}</td>
                  <td className="stok-history-note">{row.keterangan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note"><Icon name="info" size={17} weight={420} />Setiap perubahan stok tercatat permanen pada jejak audit dan tidak dapat diubah.</p>
      </section>

      <Modal open={modal?.mode === 'add' || modal?.mode === 'edit'} title={modal?.mode === 'edit' ? 'Update Stok' : 'Tambah Barang Baru'} description={modal?.mode === 'edit' ? `Perbarui data stok ${modal.row?.nama}.` : 'Tambahkan item stok baru ke posko.'} icon="inventory_2" onClose={close} width={660}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" onClick={submit}><Icon name="save" size={18} weight={520} />Simpan</button></>}>
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            <label className="field field-full"><span className="field-label">Nama Barang *</span><input className="input" value={form.nama} onChange={(e) => setField('nama', e.target.value)} placeholder="Contoh: Air Minum Kemasan" /></label>
            <label className="field"><span className="field-label">Kategori</span><select className="select" value={form.kategori} onChange={(e) => setField('kategori', e.target.value)}>{['Pangan & Air','Sandang & Tidur','Kesehatan','Perlengkapan','Lainnya'].map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
            <label className="field"><span className="field-label">Posko *</span><input className="input" list="stok-posko-list" value={form.posko} onChange={(e) => setField('posko', e.target.value)} placeholder="Pilih/tulis nama posko" /><datalist id="stok-posko-list">{poskoChoices.map((p) => <option key={p} value={p} />)}</datalist></label>
            <label className="field"><span className="field-label">Jumlah Stok *</span><input className="input" value={form.jumlah} onChange={(e) => setField('jumlah', e.target.value)} placeholder="Contoh: 180 Liter" /></label>
            <label className="field"><span className="field-label">Ambang Minimum</span><input className="input" value={form.ambang} onChange={(e) => setField('ambang', e.target.value)} placeholder="Contoh: 300 L" /></label>
            <label className="field"><span className="field-label">Level Stok (%)</span><input className="input" type="number" min="0" max="100" value={form.level} onChange={(e) => setField('level', e.target.value)} /></label>
            <label className="field"><span className="field-label">Kedaluwarsa</span><input className="input" value={form.kedaluwarsa} onChange={(e) => setField('kedaluwarsa', e.target.value)} placeholder="- atau 28 hari" /></label>
          </div>
          <p className="field-hint-inline">Status akan dihitung otomatis dari level stok (&lt;=25% Kritis, &lt;=60% Perlu Perhatian, lainnya Aman).</p>
        </div>
      </Modal>

      <Modal open={modal?.mode === 'history'} title="Riwayat Barang" description={modal?.row ? `${modal.row.nama} • ${modal.row.posko}` : ''} icon="history" onClose={close} width={700}
        footer={<button type="button" className="btn btn-primary" onClick={close}>Tutup</button>}>
        {rowHistory.length === 0 ? (
          <p className="muted">Belum ada riwayat mutasi untuk item ini.</p>
        ) : (
          <div className="table-scroll" style={{ margin: '-4px -4px 0' }}>
            <table className="data-table stok-history-table" style={{ minWidth: 0 }}>
              <thead><tr><th>Waktu</th><th>Tipe</th><th>Jumlah</th><th>Keterangan</th></tr></thead>
              <tbody>
                {rowHistory.map((row) => (
                  <tr key={row.id}>
                    <td className="stok-history-time">{row.waktu}</td>
                    <td><span className={`pill pill-${mutasiTone(row.tipe)}`}>{row.tipe}</span></td>
                    <td className={`stok-history-amount ${row.tipe === 'Masuk' ? 'is-in' : row.tipe === 'Penyesuaian' ? 'is-adjust' : 'is-out'}`}>{row.jumlah}</td>
                    <td className="stok-history-note">{row.keterangan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </>
  )
}

