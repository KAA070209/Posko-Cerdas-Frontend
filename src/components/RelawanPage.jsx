import { useMemo, useState } from 'react'
import { relawanManajemenRows, relawanManajemenTotal } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const peranOptions = ['Semua Peran', ...Array.from(new Set(relawanManajemenRows.map((row) => row.peran)))]
const statusOptions = ['Semua', 'Bertugas', 'Tersedia', 'Siaga']
const poskoOptions = ['Semua Posko', ...Array.from(new Set(relawanManajemenRows.map((row) => row.posko)))]
const sortOptions = ['Nama (A-Z)', 'Nama (Z-A)', 'Terakhir Aktif']

const emptyForm = { nama: '', kontak: '', peran: '', posko: '', keahlian: '', status: 'Tersedia' }

export default function RelawanPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(relawanManajemenRows)
  const [peran, setPeran] = useState('Semua Peran')
  const [status, setStatus] = useState('Semua')
  const [posko, setPosko] = useState('Semua Posko')
  const [urutan, setUrutan] = useState('Nama (A-Z)')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const summary = useMemo(() => {
    const bertugas = rows.filter((row) => row.status === 'Bertugas').length
    const tersedia = rows.filter((row) => row.status === 'Tersedia').length
    const siaga = rows.filter((row) => row.status === 'Siaga').length
    const poskoTerlayani = new Set(rows.map((row) => row.posko)).size
    return [
      { id: 'total', label: 'Total Relawan Terdaftar', value: `${rows.length} Relawan`, chips: [{ label: `${bertugas} Bertugas`, tone: 'info' }, { label: `${tersedia} Tersedia`, tone: 'success' }], icon: 'groups', tone: 'blue' },
      { id: 'bertugas', label: 'Sedang Bertugas', value: `${bertugas} Relawan`, note: 'Aktif pada tugas distribusi/layanan', noteTone: 'muted', icon: 'assignment_ind', tone: 'indigo' },
      { id: 'tersedia', label: 'Tersedia & Siaga', value: `${tersedia + siaga} Relawan`, note: `${tersedia} tersedia, ${siaga} siaga`, noteTone: 'muted', icon: 'person_check', tone: 'green' },
      { id: 'sebaran', label: 'Posko Terlayani', value: `${poskoTerlayani} Posko`, note: 'Relawan tersebar di seluruh sektor', noteTone: 'muted', icon: 'location_on', tone: 'amber' },
    ]
  }, [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = rows.filter((row) => {
      const cocokPeran = peran === 'Semua Peran' || row.peran === peran
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokPosko = posko === 'Semua Posko' || row.posko === posko
      const cocokPencarian = !term || [row.nama, row.kontak, row.peran, row.posko, row.keahlian, row.id].some((value) => String(value).toLowerCase().includes(term))
      return cocokPeran && cocokStatus && cocokPosko && cocokPencarian
    })
    return list.sort((a, b) => {
      if (urutan === 'Nama (Z-A)') return b.nama.localeCompare(a.nama, 'id')
      if (urutan === 'Terakhir Aktif') return b.terakhirAktif.localeCompare(a.terakhirAktif, 'id')
      return a.nama.localeCompare(b.nama, 'id')
    })
  }, [query, peran, status, posko, urutan, rows])

  const close = () => { setModal(null); setError('') }
  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))
  const openAdd = () => { setForm(emptyForm); setError(''); setModal({ mode: 'add' }) }
  const openEdit = (row) => { setForm({ nama: row.nama, kontak: row.kontak, peran: row.peran, posko: row.posko, keahlian: row.keahlian, status: row.status }); setError(''); setModal({ mode: 'edit', row }) }
  const openDetail = (row) => setModal({ mode: 'detail', row })
  const openDelete = (row) => { setError(''); setModal({ mode: 'delete', row }) }

  const submit = () => {
    if (!form.nama.trim()) return setError('Nama relawan wajib diisi.')
    if (!form.kontak.trim()) return setError('Kontak wajib diisi.')
    if (!form.peran.trim()) return setError('Peran wajib diisi.')
    if (!form.posko.trim()) return setError('Posko tugas wajib diisi.')
    const payload = { nama: form.nama.trim(), kontak: form.kontak.trim(), peran: form.peran.trim(), posko: form.posko.trim(), keahlian: form.keahlian.trim() || '-', status: form.status, tugasAktif: form.status === 'Bertugas' }
    if (modal.mode === 'add') {
      const nextId = `RLW-${String(rows.length + 1).padStart(2, '0')}`
      setRows((prev) => [{ id: nextId, ...payload, terakhirAktif: 'Baru ditambahkan' }, ...prev])
      notify(`Relawan "${payload.nama}" berhasil ditambahkan`)
    } else {
      setRows((prev) => prev.map((r) => (r.id === modal.row.id ? { ...r, ...payload } : r)))
      notify(`Data ${modal.row.nama} berhasil diperbarui`)
    }
    close()
  }

  const confirmDelete = () => {
    setRows((prev) => prev.filter((r) => r.id !== modal.row.id))
    notify(`Relawan "${modal.row.nama}" dihapus`)
    close()
  }

  const peranChoices = Array.from(new Set([...peranOptions.filter((p) => p !== 'Semua Peran'), form.peran].filter(Boolean)))
  const poskoChoices = Array.from(new Set([...poskoOptions.filter((p) => p !== 'Semua Posko'), form.posko].filter(Boolean)))

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Manajemen Relawan</h1>
          <p className="page-subtitle">Pengelolaan data relawan, penugasan per posko, status ketersediaan, dan kontak untuk koordinasi lapangan.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Icon name="person_add" size={19} weight={500} />
            Tambah Relawan
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {summary.map((stat) => (<StatCard key={stat.id} stat={stat} />))}
      </section>

      <section className="panel relawan-filters">
        <label className="field"><span className="field-label">Peran</span><select className="select" value={peran} onChange={(e) => setPeran(e.target.value)}>{peranOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Status</span><select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>{statusOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Posko Tugas</span><select className="select" value={posko} onChange={(e) => setPosko(e.target.value)}>{poskoOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Urutkan</span><select className="select" value={urutan} onChange={(e) => setUrutan(e.target.value)}>{sortOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Cari Relawan</span><span className="input-icon"><Icon name="search" size={18} weight={460} /><input className="input" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="Nama, peran, posko, atau kontak..." /></span></label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head relawan-panel-head">
          <h2 className="panel-title">Daftar Relawan</h2>
          <span className="relawan-panel-meta">Menampilkan {filtered.length} dari {rows.length} relawan</span>
        </div>
        <div className="table-scroll">
          <table className="data-table relawan-table">
            <thead>
              <tr><th>Nama &amp; Kontak</th><th>Peran &amp; Keahlian</th><th>Posko Tugas</th><th>Status</th><th>Terakhir Aktif</th><th className="col-actions">Aksi</th></tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td className="relawan-name-cell">
                    <p className="relawan-name">{row.nama}</p>
                    <p className="relawan-contact"><Icon name="call" size={14} weight={460} />{row.kontak}</p>
                  </td>
                  <td className="relawan-role-cell"><p className="relawan-role">{row.peran}</p><p className="relawan-skill">{row.keahlian}</p></td>
                  <td className="relawan-posko">{row.posko}</td>
                  <td>
                    <div className="relawan-status-stack">
                      <StatusPill status={row.status} />
                      {row.tugasAktif && <span className="pill pill-task"><Icon name="assignment" size={14} filled weight={500} />Tugas Aktif</span>}
                    </div>
                  </td>
                  <td className="relawan-last">{row.terakhirAktif}</td>
                  <td className="col-actions">
                    <ActionMenu
                      label={`Aksi ${row.nama}`}
                      items={[
                        { label: 'Lihat Detail', icon: 'visibility', onClick: () => openDetail(row) },
                        { label: 'Edit', icon: 'edit', onClick: () => openEdit(row) },
                        { label: 'Hapus', icon: 'delete', danger: true, disabled: row.tugasAktif, title: row.tugasAktif ? 'Tidak dapat dihapus karena relawan sedang bertugas' : `Hapus ${row.nama}`, onClick: () => openDelete(row) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (<tr><td className="empty-state" colSpan={6}>Tidak ada relawan yang cocok dengan pencarian atau filter.</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="table-note"><Icon name="info" size={17} weight={420} />Relawan dengan status bertugas pada distribusi aktif tidak dapat dihapus sebelum tugas selesai, demi menjaga jejak operasi.</p>
      </section>

      <Modal open={modal?.mode === 'add' || modal?.mode === 'edit'} title={modal?.mode === 'edit' ? 'Edit Relawan' : 'Tambah Relawan'} description={modal?.mode === 'edit' ? `Perbarui data ${modal.row?.nama}.` : 'Tambahkan relawan baru ke daftar penugasan.'} icon="person_add" onClose={close} width={640}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" onClick={submit}><Icon name="save" size={18} weight={520} />{modal?.mode === 'edit' ? 'Simpan Perubahan' : 'Simpan Relawan'}</button></>}>
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            <label className="field"><span className="field-label">Nama Lengkap *</span><input className="input" value={form.nama} onChange={(e) => setField('nama', e.target.value)} placeholder="Nama relawan" /></label>
            <label className="field"><span className="field-label">Kontak *</span><input className="input" value={form.kontak} onChange={(e) => setField('kontak', e.target.value)} placeholder="08xxxxxxxxxx" /></label>
            <label className="field"><span className="field-label">Peran *</span><input className="input" list="peran-relawan-list" value={form.peran} onChange={(e) => setField('peran', e.target.value)} placeholder="Contoh: Logistik" /><datalist id="peran-relawan-list">{peranChoices.map((p) => <option key={p} value={p} />)}</datalist></label>
            <label className="field"><span className="field-label">Status</span><select className="select" value={form.status} onChange={(e) => setField('status', e.target.value)}><option value="Tersedia">Tersedia</option><option value="Bertugas">Bertugas</option><option value="Siaga">Siaga</option></select></label>
            <label className="field field-full"><span className="field-label">Posko Tugas *</span><input className="input" list="posko-relawan-list" value={form.posko} onChange={(e) => setField('posko', e.target.value)} placeholder="Nama posko" /><datalist id="posko-relawan-list">{poskoChoices.map((p) => <option key={p} value={p} />)}</datalist></label>
            <label className="field field-full"><span className="field-label">Keahlian</span><input className="input" value={form.keahlian} onChange={(e) => setField('keahlian', e.target.value)} placeholder="Contoh: Pertolongan Pertama" /></label>
          </div>
        </div>
      </Modal>

      <Modal open={modal?.mode === 'detail'} title="Detail Relawan" description={modal?.row?.id} icon="badge" onClose={close} width={560} footer={<><button type="button" className="btn btn-ghost" onClick={close}>Tutup</button><button type="button" className="btn btn-primary" onClick={() => { const row = modal.row; close(); openEdit(row); }}><Icon name="edit" size={18} />Edit</button></>}>
        {modal?.row && (
          <div className="detail-grid">
            <div className="detail-item"><span className="detail-label">Nama</span><p className="detail-value is-strong">{modal.row.nama}</p></div>
            <div className="detail-item"><span className="detail-label">Kontak</span><p className="detail-value">{modal.row.kontak}</p></div>
            <div className="detail-item"><span className="detail-label">Peran</span><p className="detail-value">{modal.row.peran}</p></div>
            <div className="detail-item"><span className="detail-label">Status</span><p className="detail-value">{modal.row.status}</p></div>
            <div className="detail-item field-full" style={{ gridColumn: '1 / -1' }}><span className="detail-label">Posko Tugas</span><p className="detail-value">{modal.row.posko}</p></div>
            <div className="detail-item"><span className="detail-label">Keahlian</span><p className="detail-value">{modal.row.keahlian}</p></div>
            <div className="detail-item"><span className="detail-label">Terakhir Aktif</span><p className="detail-value">{modal.row.terakhirAktif}</p></div>
          </div>
        )}
      </Modal>

      <Modal open={modal?.mode === 'delete'} title="Hapus Relawan" description="Tindakan ini tidak dapat dibatalkan." icon="warning" iconTone="danger" onClose={close} width={480}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" style={{ background: '#c4382f', borderColor: '#c4382f' }} onClick={confirmDelete}><Icon name="delete" size={18} />Hapus Relawan</button></>}>
        <div className="confirm-box"><span className="confirm-icon"><Icon name="delete" size={22} /></span><p className="confirm-text">Anda yakin ingin menghapus <strong>{modal?.row?.nama}</strong> dari daftar relawan?</p></div>
      </Modal>
    </>
  )
}
