import { useMemo, useState } from 'react'
import { penggunaPeranRows, penggunaPeranTotal } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
import StatCard from './StatCard.jsx'
import StatusPill from './StatusPill.jsx'

const peranOptions = ['Semua Peran', ...Array.from(new Set(penggunaPeranRows.map((row) => row.peran)))]
const statusOptions = ['Semua', 'Aktif', 'Nonaktif']
const sektorOptions = ['Semua Sektor', ...Array.from(new Set(penggunaPeranRows.map((row) => row.posko)))]

const roleMeta = {
  Admin: { tone: 'admin', icon: 'shield' },
  'Koordinator Posko': { tone: 'koordinator', icon: 'person_check' },
  Relawan: { tone: 'relawan', icon: 'volunteer_activism' },
  'Pemasok UMKM': { tone: 'pemasok', icon: 'storefront' },
}

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`
const emptyForm = { nama: '', email: '', peran: 'Relawan', posko: '', status: 'Aktif' }

export default function PenggunaPeranPage({ query, onQueryChange, notify }) {
  const [rows, setRows] = useState(penggunaPeranRows)
  const [peran, setPeran] = useState('Semua Peran')
  const [status, setStatus] = useState('Semua')
  const [sektor, setSektor] = useState('Semua Sektor')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const summary = useMemo(() => {
    const total = rows.length
    const admin = rows.filter((r) => r.peran === 'Admin').length
    const koordinator = rows.filter((r) => r.peran === 'Koordinator Posko').length
    const relawan = rows.filter((r) => r.peran === 'Relawan').length
    const pemasok = rows.filter((r) => r.peran === 'Pemasok UMKM').length
    return [
      { id: 'total', label: 'Total Pengguna Terdaftar', value: `${total} Akun`, note: `${rows.filter((r) => r.status === 'Aktif').length} aktif`, noteTone: 'success', noteIcon: 'check_circle', icon: 'group', tone: 'blue' },
      { id: 'koordinator', label: 'Koordinator & Admin', value: `${admin + koordinator} Akun`, note: `${admin} Admin, ${koordinator} Koordinator Posko`, noteTone: 'muted', icon: 'admin_panel_settings', tone: 'indigo' },
      { id: 'relawan', label: 'Relawan Terdaftar', value: `${relawan} Akun`, note: 'Tersebar di posko aktif', noteTone: 'muted', icon: 'volunteer_activism', tone: 'blue' },
      { id: 'pemasok', label: 'Pemasok UMKM', value: `${pemasok} Akun`, note: 'Mitra pengadaan lokal', noteTone: 'muted', icon: 'storefront', tone: 'amber' },
    ]
  }, [rows])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((row) => {
      const cocokPeran = peran === 'Semua Peran' || row.peran === peran
      const cocokStatus = status === 'Semua' || row.status === status
      const cocokSektor = sektor === 'Semua Sektor' || row.posko === sektor
      const cocokPencarian = !term || [row.nama, row.email, row.peran, row.posko].some((value) => String(value).toLowerCase().includes(term))
      return cocokPeran && cocokStatus && cocokSektor && cocokPencarian
    })
  }, [query, peran, status, sektor, rows])

  const close = () => { setModal(null); setError('') }
  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))
  const openAdd = () => { setForm(emptyForm); setError(''); setModal({ mode: 'add' }) }
  const openEdit = (row) => { setForm({ nama: row.nama, email: row.email, peran: row.peran, posko: row.posko, status: row.status }); setError(''); setModal({ mode: 'edit', row }) }
  const openRole = (row) => { setForm({ nama: row.nama, email: row.email, peran: row.peran, posko: row.posko, status: row.status }); setError(''); setModal({ mode: 'role', row }) }

  const submit = () => {
    if (!form.nama.trim()) return setError('Nama wajib diisi.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Email tidak valid.')
    if (!form.posko.trim()) return setError('Posko/wilayah tugas wajib diisi.')
    const payload = { nama: form.nama.trim(), email: form.email.trim(), peran: form.peran, posko: form.posko.trim(), status: form.status }
    if (modal.mode === 'add') {
      const nextId = `USR-${String(rows.length + 1).padStart(2, '0')}`
      setRows((prev) => [{ id: nextId, ...payload, loginTerakhir: 'Belum pernah' }, ...prev])
      notify(`Pengguna "${payload.nama}" berhasil ditambahkan`)
    } else {
      setRows((prev) => prev.map((r) => (r.id === modal.row.id ? { ...r, ...payload } : r)))
      notify(modal.mode === 'role' ? `Peran ${modal.row.nama} diperbarui menjadi ${payload.peran}` : `Data ${modal.row.nama} berhasil diperbarui`)
    }
    close()
  }

  const handleExport = () => {
    const header = ['Nama', 'Email', 'Peran', 'Posko / Wilayah Tugas', 'Status', 'Login Terakhir']
    const lines = [header, ...filtered.map((row) => [row.nama, row.email, row.peran, row.posko, row.status, row.loginTerakhir])]
    const csv = lines.map((line) => line.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'pengguna-peran.csv'
    document.body.appendChild(link); link.click(); document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify(`${filtered.length} pengguna diekspor ke CSV`)
  }

  const peranChoices = ['Admin', 'Koordinator Posko', 'Relawan', 'Pemasok UMKM']
  const sektorChoices = Array.from(new Set([...sektorOptions.filter((s) => s !== 'Semua Sektor'), form.posko].filter(Boolean)))

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Pengguna &amp; Peran</h1>
          <p className="page-subtitle">Pengelolaan akun pengguna, hak akses berbasis peran (RBAC), dan status aktif untuk Admin, Koordinator Posko, Relawan, dan Pemasok UMKM.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={handleExport}><Icon name="download" size={18} weight={480} />Ekspor CSV</button>
          <button type="button" className="btn btn-primary" onClick={openAdd}><Icon name="person_add" size={19} weight={500} />Tambah Pengguna</button>
        </div>
      </div>

      <section className="stats-grid">{summary.map((stat) => (<StatCard key={stat.id} stat={stat} />))}</section>

      <section className="panel pengguna-filters">
        <label className="field"><span className="field-label">Peran</span><select className="select" value={peran} onChange={(e) => setPeran(e.target.value)}>{peranOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Status</span><select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>{statusOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Posko / Sektor</span><select className="select" value={sektor} onChange={(e) => setSektor(e.target.value)}>{sektorOptions.map((option) => (<option key={option} value={option}>{option}</option>))}</select></label>
        <label className="field"><span className="field-label">Pencarian</span><span className="input-icon"><Icon name="search" size={18} weight={460} /><input className="input" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="Cari nama atau email..." /></span></label>
      </section>

      <section className="panel table-panel">
        <div className="panel-head pengguna-panel-head"><h2 className="panel-title">Daftar Pengguna &amp; Hak Akses</h2><span className="pengguna-panel-meta">Menampilkan {filtered.length} dari {rows.length} akun</span></div>
        <div className="table-scroll">
          <table className="data-table pengguna-table">
            <thead><tr><th>Nama &amp; Email</th><th>Peran</th><th>Posko / Wilayah Tugas</th><th>Status</th><th>Login Terakhir</th><th className="col-actions">Aksi</th></tr></thead>
            <tbody>
              {filtered.map((row) => {
                const role = roleMeta[row.peran] || { tone: 'relawan', icon: 'person' }
                return (
                  <tr key={row.id}>
                    <td className="pengguna-name-cell"><p className="pengguna-name">{row.nama}</p><p className="pengguna-email">{row.email}</p></td>
                    <td><span className={`role-pill is-${role.tone}`}><Icon name={role.icon} size={14} filled weight={500} />{row.peran}</span></td>
                    <td className="pengguna-posko">{row.posko}</td>
                    <td><StatusPill status={row.status} /></td>
                    <td className="pengguna-login">{row.loginTerakhir}</td>
                    <td className="col-actions">
                      <ActionMenu label={`Aksi ${row.nama}`} items={[
                        { label: 'Ubah Peran', icon: 'manage_accounts', onClick: () => openRole(row) },
                        { label: 'Edit', icon: 'edit', onClick: () => openEdit(row) },
                      ]} />
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (<tr><td className="empty-state" colSpan={6}>Tidak ada pengguna yang cocok dengan pencarian atau filter.</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <Modal open={modal?.mode === 'add' || modal?.mode === 'edit' || modal?.mode === 'role'} title={modal?.mode === 'add' ? 'Tambah Pengguna' : modal?.mode === 'role' ? 'Ubah Peran Pengguna' : 'Edit Pengguna'} description={modal?.mode === 'add' ? 'Buat akun pengguna baru dan tetapkan perannya.' : `Perbarui data akun ${modal?.row?.nama || ''}.`} icon={modal?.mode === 'role' ? 'manage_accounts' : 'person_add'} onClose={close} width={620}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" onClick={submit}><Icon name="save" size={18} weight={520} />Simpan</button></>}>
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            <label className="field"><span className="field-label">Nama Lengkap *</span><input className="input" value={form.nama} onChange={(e) => setField('nama', e.target.value)} placeholder="Nama pengguna" disabled={modal?.mode === 'role'} /></label>
            <label className="field"><span className="field-label">Email *</span><input className="input" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="nama@poskocerdas.id" disabled={modal?.mode === 'role'} /></label>
            <label className="field"><span className="field-label">Peran *</span><select className="select" value={form.peran} onChange={(e) => setField('peran', e.target.value)}>{peranChoices.map((p) => <option key={p} value={p}>{p}</option>)}</select></label>
            <label className="field"><span className="field-label">Status</span><select className="select" value={form.status} onChange={(e) => setField('status', e.target.value)} disabled={modal?.mode === 'role'}><option value="Aktif">Aktif</option><option value="Nonaktif">Nonaktif</option></select></label>
            <label className="field field-full"><span className="field-label">Posko / Wilayah Tugas *</span><input className="input" list="sektor-pengguna-list" value={form.posko} onChange={(e) => setField('posko', e.target.value)} placeholder="Contoh: Posko Utama Sektor A" disabled={modal?.mode === 'role'} /><datalist id="sektor-pengguna-list">{sektorChoices.map((s) => <option key={s} value={s} />)}</datalist></label>
          </div>
          {modal?.mode === 'role' && <p className="form-info"><Icon name="info" size={16} />Perubahan peran akan tercatat pada audit log sistem.</p>}
        </div>
      </Modal>
    </>
  )
}
