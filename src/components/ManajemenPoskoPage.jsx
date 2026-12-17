import { useMemo, useState } from 'react'
import { poskoManajemenRows } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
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

const rupiah = (value) => `Rp ${Number(value || 0).toLocaleString('id-ID')}`
const angka = (value) => Number(value || 0).toLocaleString('id-ID')
const koordinat = (row) => `${row.lat}, ${row.lng}`
const okupansi = (row) => Math.round((row.terisi / row.kapasitas) * 100)

const okupansiTone = (row) => {
  const persen = okupansi(row)
  if (persen === 0) return 'empty'
  if (persen >= 75) return 'warning'
  return 'info'
}

const emptyForm = {
  nama: '',
  lat: '',
  lng: '',
  penanggungJawab: '',
  kapasitas: '',
  terisi: '',
  danaAwal: '',
  sisaDana: '',
  status: 'Aktif',
}

export default function ManajemenPoskoPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(poskoManajemenRows)
  const [status, setStatus] = useState('Semua')
  const [tugas, setTugas] = useState('Semua')
  const [urutan, setUrutan] = useState('Nama (A-Z)')
  const [modal, setModal] = useState(null) // { mode: 'add'|'edit'|'delete'|'stock', row }
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const summary = useMemo(() => {
    const aktif = rows.filter((row) => row.status === 'Aktif').length
    const siaga = rows.length - aktif
    const kapasitas = rows.reduce((total, row) => total + row.kapasitas, 0)
    const terisi = rows.reduce((total, row) => total + row.terisi, 0)
    const dana = rows.reduce((total, row) => total + row.danaAwal, 0)
    const tugasAktif = rows.filter((row) => row.tugasAktif).length

    return [
      {
        id: 'total',
        label: 'Total Posko Terdaftar',
        value: `${rows.length} Posko`,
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
        note: `Terisi ${kapasitas ? Math.round((terisi / kapasitas) * 100) : 0}% (${angka(terisi)} pengungsi)`,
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
  }, [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = rows.filter((row) => {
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

    return list.sort((a, b) => {
      if (urutan === 'Nama (Z-A)') return b.nama.localeCompare(a.nama, 'id')
      if (urutan === 'Kapasitas Terbesar') return b.kapasitas - a.kapasitas
      if (urutan === 'Dana Awal Terbesar') return b.danaAwal - a.danaAwal
      return a.nama.localeCompare(b.nama, 'id')
    })
  }, [query, status, tugas, urutan, rows])

  const openAdd = () => {
    setForm(emptyForm)
    setError('')
    setModal({ mode: 'add' })
  }
  const openEdit = (row) => {
    setForm({
      nama: row.nama,
      lat: row.lat,
      lng: row.lng,
      penanggungJawab: row.penanggungJawab,
      kapasitas: String(row.kapasitas),
      terisi: String(row.terisi),
      danaAwal: String(row.danaAwal),
      sisaDana: String(row.sisaDana),
      status: row.status,
    })
    setError('')
    setModal({ mode: 'edit', row })
  }
  const openDelete = (row) => { setError(''); setModal({ mode: 'delete', row }) }
  const openStock = (row) => { setModal({ mode: 'stock', row }) }
  const close = () => { setModal(null); setError('') }

  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))

  const submit = () => {
    if (!form.nama.trim()) return setError('Nama posko wajib diisi.')
    if (!form.penanggungJawab.trim()) return setError('Penanggung jawab wajib diisi.')
    const kapasitas = Number(form.kapasitas)
    const terisi = Number(form.terisi || 0)
    const danaAwal = Number(form.danaAwal || 0)
    const sisaDana = Number(form.sisaDana || 0)
    if (!kapasitas || kapasitas <= 0) return setError('Kapasitas harus lebih dari 0.')
    if (terisi < 0 || terisi > kapasitas) return setError('Okupansi tidak boleh melebihi kapasitas.')
    if (danaAwal < 0 || sisaDana < 0) return setError('Nominal dana tidak boleh negatif.')
    if (sisaDana > danaAwal) return setError('Sisa dana tidak boleh melebihi dana awal.')

    const payload = {
      nama: form.nama.trim(),
      lat: form.lat.trim() || '-',
      lng: form.lng.trim() || '-',
      penanggungJawab: form.penanggungJawab.trim(),
      kapasitas,
      terisi,
      danaAwal,
      sisaDana,
      status: form.status,
    }

    if (modal.mode === 'add') {
      const nextId = `POS-${String(rows.length + 1).padStart(2, '0')}`
      setRows((prev) => [{ id: nextId, ...payload, tugasAktif: false }, ...prev])
      notify(`Posko "${payload.nama}" berhasil ditambahkan`)
    } else {
      setRows((prev) => prev.map((r) => (r.id === modal.row.id ? { ...r, ...payload } : r)))
      notify(`Data ${modal.row.nama} berhasil diperbarui`)
    }
    close()
  }

  const confirmDelete = () => {
    const row = modal.row
    setRows((prev) => prev.filter((r) => r.id !== row.id))
    notify(`Posko "${row.nama}" dihapus`)
    close()
  }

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
            onClick={() => notify('Peta sebaran posko akan tersedia pada integrasi modul peta')}
          >
            <Icon name="map" size={18} weight={480} />
            Lihat Peta Posko
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={openAdd}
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
          <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            {statusOptions.map((option) => (<option key={option} value={option}>{option}</option>))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Tugas Distribusi</span>
          <select className="select" value={tugas} onChange={(e) => setTugas(e.target.value)}>
            {tugasOptions.map((option) => (<option key={option} value={option}>{option}</option>))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Urutkan</span>
          <select className="select" value={urutan} onChange={(e) => setUrutan(e.target.value)}>
            {sortOptions.map((option) => (<option key={option} value={option}>{option}</option>))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Cari Posko / Penanggung Jawab</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input className="input" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="Nama posko, ID, atau PJ..." />
          </span>
        </label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head posko-panel-head">
          <h2 className="panel-title">Daftar Posko</h2>
          <span className="posko-panel-meta">
            Menampilkan {filtered.length} dari {rows.length} posko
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
                        <span className="posko-capacity-value">{angka(row.kapasitas)} Orang</span>
                        <span className="posko-capacity-percent">{persen}% terisi</span>
                      </div>
                      <div className="posko-bar">
                        <span className={`posko-bar-fill is-${tone}`} style={{ width: `${persen}%` }} />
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
                          { label: 'Edit', icon: 'edit', onClick: () => openEdit(row) },
                          { label: 'Lihat Stok', icon: 'inventory_2', onClick: () => openStock(row) },
                          {
                            label: 'Hapus',
                            icon: 'delete',
                            danger: true,
                            disabled: row.tugasAktif,
                            title: row.tugasAktif ? 'Tidak dapat dihapus karena tugas distribusi aktif' : `Hapus ${row.nama}`,
                            onClick: () => openDelete(row),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={7}>Tidak ada posko yang cocok dengan pencarian atau filter.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          <Icon name="info" size={17} weight={420} />
          Posko dengan status tugas distribusi aktif tidak dapat dihapus demi menjaga integritas data operasional dan jejak audit.
        </p>
      </section>

      <Modal
        open={modal?.mode === 'add' || modal?.mode === 'edit'}
        title={modal?.mode === 'edit' ? 'Edit Posko' : 'Tambah Posko'}
        description={modal?.mode === 'edit' ? `Perbarui data ${modal.row?.nama}.` : 'Daftarkan posko baru ke dalam sistem.'}
        icon="home"
        onClose={close}
        width={680}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={close}>Batal</button>
            <button type="button" className="btn btn-primary" onClick={submit}>
              <Icon name="save" size={18} weight={520} />
              {modal?.mode === 'edit' ? 'Simpan Perubahan' : 'Simpan Posko'}
            </button>
          </>
        }
      >
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            <label className="field field-full">
              <span className="field-label">Nama Posko *</span>
              <input className="input" value={form.nama} onChange={(e) => setField('nama', e.target.value)} placeholder="Contoh: Posko Utama Sektor A" />
            </label>
            <label className="field">
              <span className="field-label">Penanggung Jawab *</span>
              <input className="input" value={form.penanggungJawab} onChange={(e) => setField('penanggungJawab', e.target.value)} placeholder="Nama penanggung jawab" />
            </label>
            <label className="field">
              <span className="field-label">Status</span>
              <select className="select" value={form.status} onChange={(e) => setField('status', e.target.value)}>
                <option value="Aktif">Aktif</option>
                <option value="Siaga">Siaga</option>
              </select>
            </label>
            <label className="field">
              <span className="field-label">Latitude</span>
              <input className="input" value={form.lat} onChange={(e) => setField('lat', e.target.value)} placeholder="-6.5971" />
            </label>
            <label className="field">
              <span className="field-label">Longitude</span>
              <input className="input" value={form.lng} onChange={(e) => setField('lng', e.target.value)} placeholder="106.8060" />
            </label>
            <label className="field">
              <span className="field-label">Kapasitas (orang) *</span>
              <input className="input" type="number" min="1" value={form.kapasitas} onChange={(e) => setField('kapasitas', e.target.value)} placeholder="400" />
            </label>
            <label className="field">
              <span className="field-label">Okupansi Saat Ini (orang)</span>
              <input className="input" type="number" min="0" value={form.terisi} onChange={(e) => setField('terisi', e.target.value)} placeholder="0" />
            </label>
            <label className="field">
              <span className="field-label">Dana Awal (Rp)</span>
              <input className="input" type="number" min="0" value={form.danaAwal} onChange={(e) => setField('danaAwal', e.target.value)} placeholder="50000000" />
            </label>
            <label className="field">
              <span className="field-label">Sisa Dana (Rp)</span>
              <input className="input" type="number" min="0" value={form.sisaDana} onChange={(e) => setField('sisaDana', e.target.value)} placeholder="50000000" />
            </label>
          </div>
        </div>
      </Modal>

      <Modal
        open={modal?.mode === 'delete'}
        title="Hapus Posko"
        description="Tindakan ini akan menghapus data posko dari daftar."
        icon="warning"
        iconTone="danger"
        onClose={close}
        width={480}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={close}>Batal</button>
            <button type="button" className="btn btn-primary" style={{ background: '#c4382f', borderColor: '#c4382f' }} onClick={confirmDelete}>
              <Icon name="delete" size={18} weight={500} />
              Hapus Posko
            </button>
          </>
        }
      >
        <div className="confirm-box">
          <span className="confirm-icon"><Icon name="delete" size={22} /></span>
          <p className="confirm-text">
            Anda yakin ingin menghapus <strong>{modal?.row?.nama}</strong>? Data yang dihapus tidak dapat dikembalikan.
          </p>
        </div>
      </Modal>

      <Modal
        open={modal?.mode === 'stock'}
        title="Ringkasan Stok Posko"
        description={modal?.row ? `${modal.row.nama} • ${modal.row.id}` : ''}
        icon="inventory_2"
        onClose={close}
        width={560}
        footer={<button type="button" className="btn btn-primary" onClick={close}>Tutup</button>}
      >
        {modal?.row && (
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Posko</span>
              <p className="detail-value is-strong">{modal.row.nama}</p>
            </div>
            <div className="detail-item">
              <span className="detail-label">Penanggung Jawab</span>
              <p className="detail-value">{modal.row.penanggungJawab}</p>
            </div>
            <div className="detail-item">
              <span className="detail-label">Kapasitas</span>
              <p className="detail-value">{angka(modal.row.kapasitas)} orang ({okupansi(modal.row)}% terisi)</p>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <p className="detail-value">{modal.row.status}{modal.row.tugasAktif ? ' • Tugas distribusi aktif' : ''}</p>
            </div>
            <div className="detail-divider" />
            <div className="detail-item field-full" style={{ gridColumn: '1 / -1' }}>
              <p className="form-info">
                <Icon name="info" size={16} />
                Untuk melihat dan mengubah stok per barang, buka menu <strong style={{ marginLeft: 4 }}>Stok Logistik</strong> lalu filter berdasarkan posko ini.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
