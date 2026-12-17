import { useEffect, useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'

const formatRupiah = (value) => `Rp ${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`

const tabs = [
  { id: 'menunggu', label: 'Menunggu', icon: 'hourglass_empty', tone: 'navy' },
  { id: 'disetujui', label: 'Disetujui', icon: 'check_circle', tone: 'success' },
  { id: 'ditolak', label: 'Ditolak', icon: 'cancel', tone: 'danger' },
  { id: 'otomatis', label: 'Otomatis', icon: 'autorenew', tone: 'blue' },
]

const initialPending = [
  {
    id: 'APR-001',
    type: 'pengadaan',
    priorityLabel: 'Prioritas #1 · Kelas D — Pengadaan Lokal UMKM',
    priorityTone: 'danger',
    priorityIcon: 'warning',
    humanLabel: 'Wajib Persetujuan Manusia',
    title: 'Draf PO: 150 Liter Air Minum dari Depot Air Sumber Jaya (UMKM Lokal)',
    valueLabel: 'Estimasi Nilai PO',
    reasonTitle: 'Alasan Rekomendasi Agen AI',
    reason:
      'Stok Posko B hanya 300L, kurang 150L untuk memenuhi kebutuhan mendesak di Dusun Melati (total kebutuhan 450L). Pengadaan lokal UMKM dipilih untuk mempercepat pemenuhan tanpa menunggu kiriman pusat.',
    quantity: 150,
    unit: 'L',
    supplierName: 'Depot Air Sumber Jaya',
    pricePerUnit: 500,
    suppliers: [
      {
        name: 'Depot Air Sumber Jaya',
        pricePerUnit: 500,
        distance: '3 km',
        total: 75000,
        selected: true,
        status: 'Dipilih AI (Termurah & Terdekat)',
      },
      {
        name: 'Tirta Sejahtera UMKM',
        pricePerUnit: 550,
        distance: '4,2 km',
        total: 82500,
        selected: false,
        status: 'Alternatif #2',
      },
    ],
    fund: { balance: 42500000, deduction: 75000 },
    message:
      '"Halo Depot Air Sumber Jaya, Posko Cerdas Sektor A memesan 150 Liter Air Minum (Rp 500/L, total Rp 75.000) untuk pengiriman darurat ke Dusun Melati. Mohon konfirmasi kesiapan stok."',
    approveLabel: 'Setujui PO',
  },
  {
    id: 'APR-002',
    type: 'distribusi',
    priorityLabel: 'Prioritas #2 · Kelas C — Distribusi Stok',
    priorityTone: 'warning',
    priorityIcon: 'local_shipping',
    humanLabel: null,
    title: 'Kirim 300 Liter Air Minum dari Posko B ke Dusun Melati via Relawan Budi',
    reasonTitle: 'Alasan Pemilihan Posko B & Relawan Budi',
    reason:
      'Relawan Budi memiliki kapasitas angkut kendaraan 350L, jarak tempuh 8,5 km dengan rute tercepat, dan estimasi waktu tiba 25 menit ke Dusun Melati.',
    quantity: 300,
    destination: 'Dusun Melati',
    volunteer: 'Budi',
    startingStock: 300,
    approveLabel: 'Setujui',
  },
]

const initialApproved = [
  ['Distribusi 120 selimut dari Posko Utama ke Posko RW 04', 'Kelas C — Distribusi Stok', 'Relawan Ahmad Fauzi', 'Hari ini, 14:12'],
  ['Pengadaan 200 porsi makanan siap saji dari Katering Ibu Sari', 'Kelas C — Pengadaan Lokal UMKM', 'Konfirmasi pemasok diterima', 'Hari ini, 13:48'],
  ['Pengadaan 500 kg beras dari Toko Sembako Makmur', 'Kelas D — Pengadaan Lokal UMKM', 'PO diterbitkan ke pemasok', 'Hari ini, 13:05'],
  ['Distribusi 80 paket obat P3K ke Posko B', 'Kelas C — Distribusi Stok', 'Relawan Siti Aminah', 'Hari ini, 12:30'],
  ['Pengadaan 150 liter air minum dari Depot Air Sumber Jaya', 'Kelas C — Pengadaan Lokal UMKM', 'PO diterbitkan ke pemasok', 'Hari ini, 11:55'],
  ['Distribusi 60 selimut dari Posko C ke Posko RW 04', 'Kelas C — Distribusi Stok', 'Relawan Rizky Pratama', 'Hari ini, 10:40'],
  ['Pengadaan 100 dus air minum dari Depot Air Sumber Jaya', 'Kelas D — Pengadaan Lokal UMKM', 'PO diterbitkan ke pemasok', 'Hari ini, 09:25'],
  ['Distribusi 45 paket P3K ke Dusun Kenanga', 'Kelas C — Distribusi Stok', 'Relawan Bayu Nugroho', 'Hari ini, 08:50'],
  ['Pengadaan 300 porsi nasi kotak dari Katering Ibu Sari', 'Kelas C — Pengadaan Lokal UMKM', 'Konfirmasi pemasok diterima', 'Kemarin, 19:10'],
  ['Distribusi 200 liter air minum dari Posko Utama ke Posko B', 'Kelas C — Distribusi Stok', 'Relawan Agus Salim', 'Kemarin, 17:35'],
  ['Pengadaan 25 tenda pengungsian dari Konveksi Mitra Sandang', 'Kelas D — Pengadaan Lokal UMKM', 'PO diterbitkan ke pemasok', 'Kemarin, 15:20'],
  ['Distribusi 90 selimut dari Posko Utama ke Dusun Timur', 'Kelas C — Distribusi Stok', 'Relawan Ahmad Fauzi', 'Kemarin, 13:45'],
  ['Pengadaan 400 kg beras dari Toko Sembako Makmur', 'Kelas C — Pengadaan Lokal UMKM', 'PO diterbitkan ke pemasok', 'Kemarin, 11:02'],
  ['Distribusi 50 paket obat umum ke Posko RW 04', 'Kelas C — Distribusi Stok', 'Relawan Siti Aminah', 'Kemarin, 09:18'],
].map(([title, meta, detail, time], index) => ({
  id: `APR-D${String(index + 1).padStart(2, '0')}`,
  title,
  meta,
  detail,
  time,
}))

const initialRejected = [
  {
    id: 'APR-R01',
    title: 'Draf PO: 300 Liter Air Minum dari Tirta Sejahtera UMKM',
    meta: 'Kelas D — Pengadaan Lokal UMKM',
    detail: 'Ditolak Koordinator — harga satuan di atas harga pasar dan jarak lebih jauh.',
    time: 'Kemarin, 16:05',
  },
]

const autoTemplates = [
  ['Sinkronisasi stok otomatis', 'Air Minum Kemasan', 'Posko B - Balai Warga'],
  ['Pencatatan mutasi otomatis', 'Selimut Tebal', 'Posko C - Gudang Serbaguna'],
  ['Pemantauan ambang minimum', 'Paket Obat Umum & P3K', 'Posko Utama Sektor A'],
  ['Pembaruan level stok', 'Makanan Siap Saji', 'Posko RW 04'],
  ['Peringatan kedaluwarsa', 'Makanan Siap Saji', 'Posko RW 04'],
  ['Sinkronisasi data pemasok', 'Depot Air Sumber Jaya', 'Sektor A'],
  ['Pencatatan laporan warga', 'Laporan Dusun Melati', 'Sektor A'],
]

const initialAuto = Array.from({ length: 28 }, (_, index) => {
  const [action, item, location] = autoTemplates[index % autoTemplates.length]
  const hour = 14 - Math.floor(index / 3)
  const minute = 45 - (index % 3) * 14
  return {
    id: `APR-A${String(index + 1).padStart(2, '0')}`,
    title: `${action}: ${item}`,
    meta: `${location} • Dalam pagu anggaran otonomi Level 1`,
    detail: 'Dieksekusi otomatis oleh Agen AI tanpa memerlukan persetujuan manual.',
    time: index < 3 ? `Hari ini, 14:${String(10 + index * 9).padStart(2, '0')}` : `Hari ini, ${String(Math.max(0, hour)).padStart(2, '0')}:${String(Math.abs(minute)).padStart(2, '0')}`,
  }
})

const tabStatus = {
  disetujui: { label: 'Disetujui', icon: 'check_circle', tone: 'success' },
  ditolak: { label: 'Ditolak', icon: 'cancel', tone: 'danger' },
  otomatis: { label: 'Otomatis', icon: 'autorenew', tone: 'blue' },
}

function matchesQuery(item, term) {
  if (!term) return true
  return [item.title, item.meta, item.detail, item.reason, item.priorityLabel, item.valueLabel]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(term)
}

export default function PersetujuanKoordinatorPage({ query = '', notify, onPendingCountChange }) {
  const [activeTab, setActiveTab] = useState('menunggu')
  const [pending, setPending] = useState(initialPending)
  const [approved, setApproved] = useState(initialApproved)
  const [rejected, setRejected] = useState(initialRejected)
  const [auto] = useState(initialAuto)
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [editError, setEditError] = useState('')

  const term = query.trim().toLowerCase()

  const counts = useMemo(
    () => ({
      menunggu: pending.length,
      disetujui: approved.length,
      ditolak: rejected.length,
      otomatis: auto.length,
    }),
    [pending.length, approved.length, rejected.length, auto.length],
  )

  useEffect(() => {
    onPendingCountChange?.(pending.length)
  }, [pending.length, onPendingCountChange])

  const filteredPending = useMemo(
    () => pending.filter((item) => matchesQuery(item, term)),
    [pending, term],
  )

  const historyMap = { disetujui: approved, ditolak: rejected, otomatis: auto }
  const filteredHistory = useMemo(() => {
    if (activeTab === 'menunggu') return []
    return historyMap[activeTab].filter((item) => matchesQuery(item, term))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, approved, rejected, auto, term])

  const decide = (item, decision) => {
    setPending((prev) => prev.filter((entry) => entry.id !== item.id))
    const meta = item.priorityLabel.replace(/^Prioritas #\d+ · /, '')
    if (decision === 'setuju') {
      const detail =
        item.type === 'pengadaan'
          ? `Disetujui Koordinator — pesan PO diteruskan ke ${item.supplierName}`
          : `Disetujui Koordinator — ditugaskan ke Relawan ${item.volunteer}`
      setApproved((prev) => [
        { id: item.id, title: item.title, meta, detail, time: 'Baru saja' },
        ...prev,
      ])
      if (item.type === 'pengadaan') {
        notify?.(`PO ${item.quantity} Liter Air Minum disetujui — pesan diteruskan ke ${item.supplierName}`)
      } else {
        notify?.(`Distribusi ${item.quantity} Liter Air Minum disetujui — tugas diteruskan ke Relawan ${item.volunteer}`)
      }
    } else {
      setRejected((prev) => [
        {
          id: item.id,
          title: item.title,
          meta,
          detail: 'Ditolak Koordinator — pengajuan dicatat pada Audit Log Sistem.',
          time: 'Baru saja',
        },
        ...prev,
      ])
      notify?.('Pengajuan ditolak dan dicatat di Audit Log Sistem')
    }
  }

  const openEdit = (item) => {
    setEditing(item)
    setEditError('')
    if (item.type === 'pengadaan') {
      setEditForm({
        quantity: item.quantity,
        pricePerUnit: item.pricePerUnit,
        message: item.message.replace(/^"|"$/g, ''),
      })
    } else {
      setEditForm({
        quantity: item.quantity,
        volunteer: item.volunteer,
        reason: item.reason,
      })
    }
  }

  const closeEdit = () => {
    setEditing(null)
    setEditError('')
  }

  const setEditField = (key, value) => setEditForm((prev) => ({ ...prev, [key]: value }))

  const submitEdit = () => {
    if (!editing) return
    const quantity = Number(editForm.quantity)
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setEditError('Jumlah harus berupa angka lebih dari 0.')
      return
    }
    if (editing.type === 'pengadaan') {
      const pricePerUnit = Number(editForm.pricePerUnit)
      if (!Number.isFinite(pricePerUnit) || pricePerUnit <= 0) {
        setEditError('Harga satuan harus berupa angka lebih dari 0.')
        return
      }
      const total = quantity * pricePerUnit
      if (total > editing.fund.balance) {
        setEditError('Nilai PO melebihi saldo dana posko saat ini.')
        return
      }
      const message = editForm.message.trim()
      if (!message) {
        setEditError('Pesan untuk pemasok wajib diisi.')
        return
      }
      setPending((prev) =>
        prev.map((item) => {
          if (item.id !== editing.id) return item
          return {
            ...item,
            quantity,
            pricePerUnit,
            title: `Draf PO: ${quantity} Liter Air Minum dari ${item.supplierName} (UMKM Lokal)`,
            valueLabel: item.valueLabel,
            fund: { ...item.fund, deduction: total },
            message: `"${message.replace(/^"|"$/g, '')}"`,
            suppliers: item.suppliers.map((supplier) =>
              supplier.name === item.supplierName
                ? { ...supplier, pricePerUnit, total }
                : supplier,
            ),
          }
        }),
      )
      notify?.('Draf PO berhasil diperbarui')
    } else {
      if (quantity > editing.startingStock) {
        setEditError(`Jumlah kirim tidak boleh melebihi stok tersedia (${editing.startingStock} Liter).`)
        return
      }
      const volunteer = String(editForm.volunteer || '').trim()
      if (!volunteer) {
        setEditError('Nama relawan wajib diisi.')
        return
      }
      const reason = String(editForm.reason || '').trim()
      if (!reason) {
        setEditError('Alasan pemilihan wajib diisi.')
        return
      }
      setPending((prev) =>
        prev.map((item) => {
          if (item.id !== editing.id) return item
          return {
            ...item,
            quantity,
            volunteer,
            reason,
            title: `Kirim ${quantity} Liter Air Minum dari Posko B ke ${item.destination} via Relawan ${volunteer}`,
          }
        }),
      )
      notify?.('Rencana distribusi berhasil diperbarui')
    }
    closeEdit()
  }

  const renderPendingCard = (item) => {
    const afterStock = Math.max(0, item.startingStock - item.quantity)
    const remainingFund = item.type === 'pengadaan' ? item.fund.balance - item.fund.deduction : null

    return (
      <article key={item.id} className="approval-card">
        <div className="approval-card-badges">
          <span className={`approval-badge is-${item.priorityTone}`}>
            <Icon name={item.priorityIcon} size={13} filled weight={550} />
            {item.priorityLabel}
          </span>
          {item.humanLabel && (
            <span className="approval-badge is-human">
              <Icon name="verified_user" size={13} weight={520} />
              {item.humanLabel}
            </span>
          )}
        </div>

        <div className="approval-title-row">
          <h2 className="approval-card-title">{item.title}</h2>
          {item.type === 'pengadaan' && (
            <div className="approval-value">
              <span className="approval-value-label">{item.valueLabel}</span>
              <strong className="approval-value-amount">{formatRupiah(item.fund.deduction)}</strong>
            </div>
          )}
        </div>

        {item.type === 'pengadaan' && (
          <div className="approval-reason">
            <div className="approval-reason-head">
              <Icon name="inventory_2" size={16} weight={500} />
              <span>{item.reasonTitle}</span>
            </div>
            <p>{item.reason}</p>
          </div>
        )}

        {item.type === 'pengadaan' ? (
          <>
            <p className="approval-section-label">Perbandingan 2 Pemasok UMKM Terdekat</p>
            <div className="approval-table-wrap">
              <table className="approval-table">
                <thead>
                  <tr>
                    <th>Pemasok UMKM</th>
                    <th>Harga Satuan</th>
                    <th>Jarak</th>
                    <th>Total ({item.quantity}L)</th>
                    <th>Status Pilihan</th>
                  </tr>
                </thead>
                <tbody>
                  {item.suppliers.map((supplier) => (
                    <tr key={supplier.name}>
                      <td className="approval-supplier-name">{supplier.name}</td>
                      <td>{formatRupiah(supplier.pricePerUnit)}/{item.unit}</td>
                      <td>{supplier.distance}</td>
                      <td className="approval-total-cell">{formatRupiah(supplier.total)}</td>
                      <td>
                        {supplier.selected ? (
                          <span className="approval-choice is-selected">
                            <Icon name="check_circle" size={13} filled weight={550} />
                            {supplier.status}
                          </span>
                        ) : (
                          <span className="approval-choice">{supplier.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="approval-two-col">
              <div className="approval-box">
                <div className="approval-box-head">
                  <Icon name="account_balance_wallet" size={16} weight={500} />
                  <span>Dampak Dana Posko</span>
                </div>
                <div className="approval-box-body">
                  <div className="approval-line">
                    <span>Saldo Saat Ini:</span>
                    <strong>{formatRupiah(item.fund.balance)}</strong>
                  </div>
                  <div className="approval-line is-deduction">
                    <span>Potongan PO Ini:</span>
                    <strong>-{formatRupiah(item.fund.deduction)}</strong>
                  </div>
                  <div className="approval-divider" />
                  <div className="approval-line is-total">
                    <span>Sisa Dana setelah PO:</span>
                    <strong>{formatRupiah(remainingFund)}</strong>
                  </div>
                </div>
              </div>

              <div className="approval-box">
                <div className="approval-box-head">
                  <Icon name="chat_bubble" size={16} weight={500} />
                  <span>Pratinjau Pesan Bot ke Pemasok</span>
                </div>
                <blockquote className="approval-message">{item.message}</blockquote>
              </div>
            </div>
          </>
        ) : (
          <div className="approval-two-col">
            <div className="approval-reason approval-reason-compact">
              <div className="approval-reason-head">
                <Icon name="inventory_2" size={16} weight={500} />
                <span>{item.reasonTitle}</span>
              </div>
              <p>{item.reason}</p>
            </div>
            <div className="approval-box">
              <div className="approval-box-head">
                <Icon name="inventory_2" size={16} weight={500} />
                <span>Dampak Stok Posko B</span>
              </div>
              <div className="approval-box-body">
                <div className="approval-line">
                  <span>Stok Air Minum Posko B Saat Ini:</span>
                  <strong>{item.startingStock} Liter</strong>
                </div>
                <div className="approval-line is-warning">
                  <span>Stok Setelah Pengiriman:</span>
                  <strong>
                    {afterStock} Liter{afterStock === 0 ? ' (Menunggu Pengisian Ulang)' : ''}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="approval-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => decide(item, 'setuju')}
          >
            <Icon name="check_circle" size={17} weight={520} />
            {item.approveLabel}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => openEdit(item)}>
            <Icon name="edit" size={16} weight={500} />
            Ubah
          </button>
          <button
            type="button"
            className="btn btn-outline approval-reject-btn"
            onClick={() => decide(item, 'tolak')}
          >
            <Icon name="cancel" size={17} weight={500} />
            Tolak
          </button>
        </div>
      </article>
    )
  }

  const renderHistoryCard = (item) => {
    const status = tabStatus[activeTab]
    return (
      <article key={item.id} className="approval-history-card">
        <div className="approval-history-top">
          <span className={`approval-history-status is-${status.tone}`}>
            <Icon name={status.icon} size={13} filled weight={550} />
            {status.label}
          </span>
          <span className="approval-history-time">{item.time}</span>
        </div>
        <h3 className="approval-history-title">{item.title}</h3>
        <p className="approval-history-meta">{item.meta}</p>
        <p className="approval-history-detail">{item.detail}</p>
      </article>
    )
  }

  const activeList = activeTab === 'menunggu' ? filteredPending : filteredHistory

  return (
    <div className="coord-page approval-page">
      <div className="coord-head approval-head">
        <div className="coord-head-main">
          {counts.menunggu > 0 && (
            <div className="coord-alert-row">
              <span className="coord-alert-chip">
                <Icon name="warning" size={14} filled weight={550} />
                {counts.menunggu} Keputusan Menunggu Persetujuan
              </span>
            </div>
          )}
          <h1 className="page-title">Antrean Persetujuan</h1>
          <p className="page-subtitle approval-subtitle">
            Diurutkan berdasarkan tingkat urgensi dan dampak logistik lapangan (Human-in-the-Loop).
          </p>
        </div>
      </div>

      <div className="approval-tabs" role="tablist" aria-label="Filter status persetujuan">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`approval-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon
                name={tab.icon}
                size={16}
                filled={isActive && tab.id !== 'menunggu'}
                weight={520}
                className={`approval-tab-icon is-${tab.tone}`}
              />
              <span>{tab.label}</span>
              <span className="approval-tab-count">{counts[tab.id]}</span>
            </button>
          )
        })}
      </div>

      {activeList.length === 0 ? (
        <div className="approval-empty">
          <span className="approval-empty-icon">
            <Icon name={activeTab === 'menunggu' ? 'task_alt' : 'search_off'} size={26} weight={450} />
          </span>
          <p className="approval-empty-title">
            {term
              ? 'Tidak ada pengajuan yang cocok dengan pencarian.'
              : activeTab === 'menunggu'
                ? 'Tidak ada keputusan yang menunggu persetujuan.'
                : 'Belum ada riwayat pada kategori ini.'}
          </p>
          <p className="approval-empty-desc">
            {activeTab === 'menunggu' && !term
              ? 'Semua pengajuan pada antrean sudah ditindaklanjuti.'
              : 'Coba ubah kata kunci pencarian atau pilih tab lain.'}
          </p>
        </div>
      ) : activeTab === 'menunggu' ? (
        <div className="approval-list">{activeList.map(renderPendingCard)}</div>
      ) : (
        <div className="approval-history-list">{activeList.map(renderHistoryCard)}</div>
      )}

      <Modal
        open={Boolean(editing)}
        title={editing?.type === 'pengadaan' ? 'Ubah Draf PO' : 'Ubah Rencana Distribusi'}
        description={
          editing?.type === 'pengadaan'
            ? 'Sesuaikan jumlah, harga, atau pesan sebelum mengirim pesanan ke pemasok.'
            : 'Sesuaikan jumlah kirim, relawan, atau alasan pemilihan sebelum disetujui.'
        }
        icon="edit"
        onClose={closeEdit}
        width={620}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={closeEdit}>
              Batal
            </button>
            <button type="button" className="btn btn-primary" onClick={submitEdit}>
              <Icon name="save" size={18} weight={520} />
              Simpan Perubahan
            </button>
          </>
        }
      >
        <div className="modal-form">
          {editError && <p className="form-error">{editError}</p>}
          <div className="modal-form-grid">
            <label className="field">
              <span className="field-label">
                {editing?.type === 'pengadaan' ? 'Jumlah (Liter) *' : 'Jumlah Kirim (Liter) *'}
              </span>
              <input
                className="input"
                type="number"
                min="1"
                value={editForm.quantity ?? ''}
                onChange={(event) => setEditField('quantity', event.target.value)}
              />
            </label>
            {editing?.type === 'pengadaan' ? (
              <label className="field">
                <span className="field-label">Harga Satuan (Rp/Liter) *</span>
                <input
                  className="input"
                  type="number"
                  min="1"
                  value={editForm.pricePerUnit ?? ''}
                  onChange={(event) => setEditField('pricePerUnit', event.target.value)}
                />
              </label>
            ) : (
              <label className="field">
                <span className="field-label">Relawan Pengangkut *</span>
                <input
                  className="input"
                  value={editForm.volunteer ?? ''}
                  onChange={(event) => setEditField('volunteer', event.target.value)}
                  placeholder="Nama relawan"
                />
              </label>
            )}
            {editing?.type === 'pengadaan' ? (
              <label className="field field-full">
                <span className="field-label">Pesan Bot ke Pemasok *</span>
                <textarea
                  className="input"
                  value={editForm.message ?? ''}
                  onChange={(event) => setEditField('message', event.target.value)}
                  rows={4}
                />
              </label>
            ) : (
              <label className="field field-full">
                <span className="field-label">Alasan Pemilihan *</span>
                <textarea
                  className="input"
                  value={editForm.reason ?? ''}
                  onChange={(event) => setEditField('reason', event.target.value)}
                  rows={4}
                />
              </label>
            )}
          </div>
          {editing?.type === 'pengadaan' && (
            <p className="field-hint-inline">
              Estimasi nilai PO baru:{' '}
              <strong>
                {formatRupiah(Number(editForm.quantity || 0) * Number(editForm.pricePerUnit || 0))}
              </strong>
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
