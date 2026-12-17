import { useMemo, useState } from 'react'
import { tabs, tableConfig } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'
import StatusPill from './StatusPill.jsx'

const toLabel = (key) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())

export default function MasterTable({ query, onAction }) {
  const [activeTab, setActiveTab] = useState('posko')
  const [store, setStore] = useState(() => Object.fromEntries(Object.entries(tableConfig).map(([k, v]) => [k, v.rows])))
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({})
  const [error, setError] = useState('')

  const config = tableConfig[activeTab]
  const rows = store[activeTab] || []

  const filteredRows = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return rows
    return rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(term)))
  }, [rows, query])

  const close = () => { setModal(null); setError('') }
  const openEdit = (row) => { setForm({ ...row }); setError(''); setModal({ mode: 'edit', row }) }
  const openDelete = (row) => { setModal({ mode: 'delete', row }) }
  const setField = (key, value) => setForm((c) => ({ ...c, [key]: value }))

  const submit = () => {
    const missing = config.columns.find((col) => !String(form[col.key] ?? '').trim())
    if (missing) return setError(`Kolom ${missing.label} wajib diisi.`)
    setStore((prev) => ({ ...prev, [activeTab]: prev[activeTab].map((r) => (r.id === modal.row.id ? { ...r, ...form } : r)) }))
    onAction?.(`Data ${modal.row.id} berhasil diperbarui`)
    close()
  }

  const confirmDelete = () => {
    setStore((prev) => ({ ...prev, [activeTab]: prev[activeTab].filter((r) => r.id !== modal.row.id) }))
    onAction?.(`Data ${modal.row.id} dihapus`)
    close()
  }

  return (
    <section className="panel table-panel">
      <div className="tabs" role="tablist">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} className={`tab ${activeTab === tab.id ? 'is-active' : ''}`} onClick={() => setActiveTab(tab.id)}>
            {tab.label} <span className="tab-count">({(store[tab.id] || []).length})</span>
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {config.columns.map((column) => (<th key={column.key} className={column.className || ''}>{column.label}</th>))}
              <th className="col-actions">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id}>
                {config.columns.map((column) => (
                  <td key={column.key} className={column.className || ''}>
                    {column.type === 'status' ? <StatusPill status={row[column.key]} /> : row[column.key]}
                  </td>
                ))}
                <td className="col-actions">
                  <ActionMenu label={`Aksi ${row.id}`} items={[
                    { label: 'Edit', icon: 'edit', onClick: () => openEdit(row) },
                    { label: 'Hapus', icon: 'delete', danger: true, onClick: () => openDelete(row) },
                  ]} />
                </td>
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr><td className="empty-state" colSpan={config.columns.length + 1}>Tidak ada data yang cocok dengan pencarian.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="table-note"><Icon name="info" size={17} weight={420} />{config.note}</p>

      <Modal open={modal?.mode === 'edit'} title={`Edit ${modal?.row?.id || 'Data'}`} description="Perbarui data pada tabel master." icon="edit" onClose={close} width={620}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" onClick={submit}><Icon name="save" size={18} weight={520} />Simpan</button></>}>
        <div className="modal-form">
          {error && <p className="form-error">{error}</p>}
          <div className="modal-form-grid">
            {config.columns.map((column) => (
              <label className={`field ${column.key === 'nama' || column.key === 'koordinat' || column.key === 'email' ? 'field-full' : ''}`} key={column.key}>
                <span className="field-label">{column.label}</span>
                <input className="input" value={form[column.key] ?? ''} onChange={(e) => setField(column.key, e.target.value)} disabled={column.key === 'id'} />
              </label>
            ))}
          </div>
        </div>
      </Modal>

      <Modal open={modal?.mode === 'delete'} title="Hapus Data" description="Tindakan ini tidak dapat dibatalkan." icon="warning" iconTone="danger" onClose={close} width={460}
        footer={<><button type="button" className="btn btn-ghost" onClick={close}>Batal</button><button type="button" className="btn btn-primary" style={{ background: '#c4382f', borderColor: '#c4382f' }} onClick={confirmDelete}><Icon name="delete" size={18} />Hapus</button></>}>
        <div className="confirm-box"><span className="confirm-icon"><Icon name="delete" size={22} /></span><p className="confirm-text">Anda yakin ingin menghapus data <strong>{modal?.row?.id}</strong>?</p></div>
      </Modal>
    </section>
  )
}
