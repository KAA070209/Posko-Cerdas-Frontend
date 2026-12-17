import Icon from './Icon.jsx'

const buildSummaryCards = (pendingApprovalCount) => [
  {
    id: 'laporan',
    label: 'Laporan Masuk',
    value: '14',
    note: '3 laporan kritis baru',
    icon: 'inbox',
    tone: 'blue',
  },
  {
    id: 'kebutuhan',
    label: 'Kebutuhan Tertunda',
    value: '5',
    note: 'Perlu pemenuhan segera',
    icon: 'schedule',
    tone: 'warning',
  },
  {
    id: 'persetujuan',
    label: 'Menunggu Persetujuan',
    value: String(pendingApprovalCount),
    note: pendingApprovalCount > 0 ? 'Wajib verifikasi manusia' : 'Tidak ada antrean',
    icon: 'hourglass_top',
    tone: pendingApprovalCount > 0 ? 'danger' : 'green',
  },
  {
    id: 'dana',
    label: 'Sisa Dana Posko',
    value: 'Rp 42.500.000',
    note: 'Alokasi UMKM & logistik',
    icon: 'account_balance_wallet',
    tone: 'green',
    isMoney: true,
  },
]

const boardRows = [
  {
    id: 'air',
    nama: 'Air Minum',
    kebutuhan: '450 L',
    stok: '300 L',
    status: 'Kurang 150 L',
    tone: 'danger',
    icon: 'water_drop',
  },
  {
    id: 'makanan',
    nama: 'Makanan Siap Saji',
    kebutuhan: '200 porsi',
    stok: '250 porsi',
    status: 'Cukup',
    tone: 'success',
    icon: 'inventory_2',
  },
  {
    id: 'selimut',
    nama: 'Selimut',
    kebutuhan: '80 buah',
    stok: '60 buah',
    status: 'Kurang 20',
    tone: 'warning',
    icon: 'inventory_2',
  },
  {
    id: 'obat',
    nama: 'Obat Umum',
    kebutuhan: '40 paket',
    stok: '50 paket',
    status: 'Cukup',
    tone: 'success',
    icon: 'inventory_2',
  },
]

const incomingReports = [
  {
    id: 'RPT-01',
    score: 'Skor 92 · Kritis',
    tone: 'danger',
    metaIcon: 'mic',
    meta: 'Pesanan suara · 3 mnt lalu',
    title: 'Dusun Melati: 450L Air Minum',
    description:
      'Kelompok rentan balita & lansia terdampak banjir setinggi 1,2 meter. Akses jalan utama terputus.',
  },
  {
    id: 'RPT-02',
    score: 'Skor 78 · Penting',
    tone: 'warning',
    metaIcon: 'photo_camera',
    meta: 'Foto & teks · 12 mnt lalu',
    title: 'Posko RW 04: 80 Selimut',
    description:
      'Pengungsi di balai warga bertambah 35 orang malam ini, suhu udara turun pascahujan deras.',
  },
  {
    id: 'RPT-03',
    score: 'Skor 64 · Terpantau',
    tone: 'neutral',
    metaIcon: 'chat_bubble',
    meta: 'Teks · 25 mnt lalu',
    title: 'Dusun Kenanga: 200 Porsi Makanan Siap Saji',
    description:
      'Dapur umum lokal memerlukan tambahan suplai makan malam untuk relawan dan warga.',
  },
]

const statusIcon = {
  danger: 'warning',
  warning: 'warning',
  success: 'check_circle',
}

export default function KoordinatorDashboard({ query = '', onNavigate, notify, pendingApprovalCount = 0 }) {
  const q = query.trim().toLowerCase()
  const summaryCards = buildSummaryCards(pendingApprovalCount)
  const filteredBoard = boardRows.filter((row) =>
    !q
      ? true
      : [row.nama, row.kebutuhan, row.stok, row.status].join(' ').toLowerCase().includes(q),
  )
  const filteredReports = incomingReports.filter((report) =>
    !q
      ? true
      : [report.title, report.description, report.meta, report.score]
          .join(' ')
          .toLowerCase()
          .includes(q),
  )

  const openApprovals = () => {
    if (onNavigate) onNavigate('persetujuan')
    else notify?.(`Antrean persetujuan: ${pendingApprovalCount} pengajuan menunggu verifikasi Anda`)
  }

  return (
    <div className="coord-page">
      <div className="coord-head">
        <div className="coord-head-main">
          <div className="coord-alert-row">
            <span className="coord-alert-chip">
              <Icon name="warning" size={14} filled weight={550} />
              Status Tanggap Darurat Banjir — Sektor A
            </span>
            <span className="coord-updated">Pembaruan terakhir: 2 menit lalu</span>
          </div>
          <h1 className="page-title">Beranda Koordinator</h1>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary coord-approve-btn" onClick={openApprovals}>
            <Icon name="rule" size={18} weight={500} />
            {pendingApprovalCount > 0 ? `Buka Antrean Persetujuan (${pendingApprovalCount})` : 'Buka Antrean Persetujuan'}
          </button>
        </div>
      </div>

      <section className="coord-stats" aria-label="Ringkasan kondisi posko">
        {summaryCards.map((card) => (
          <article key={card.id} className="coord-stat-card">
            <header className="coord-stat-head">
              <span className="coord-stat-label">{card.label}</span>
              <span className={`coord-stat-icon tone-${card.tone}`}>
                <Icon name={card.icon} size={18} weight={500} />
              </span>
            </header>
            <p className={`coord-stat-value ${card.isMoney ? 'is-money' : ''}`}>{card.value}</p>
            <p className="coord-stat-note">{card.note}</p>
          </article>
        ))}

        <article className="coord-stat-card is-ai">
          <header className="coord-stat-head">
            <span className="coord-stat-label">Status Agen AI</span>
            <span className="coord-ai-pill">
              <span className="coord-ai-dot" aria-hidden="true" />
              Aktif
            </span>
          </header>
          <p className="coord-stat-value coord-ai-level">Level 1</p>
          <p className="coord-stat-note">Anggaran Otonomi</p>
          <button
            type="button"
            className="link coord-ai-link"
            onClick={() => notify?.('Jejak agen & anggaran otonomi sedang disiapkan')}
          >
            Lihat Jejak Agen
            <Icon name="arrow_forward" size={15} weight={500} />
          </button>
        </article>
      </section>

      <div className="coord-main-grid">
        <section className="panel coord-board">
          <div className="coord-panel-head">
            <div>
              <h2 className="coord-panel-title">Papan Kebutuhan vs Pasokan</h2>
              <p className="coord-panel-desc">
                Perbandingan kebutuhan mendesak terhadap ketersediaan stok posko saat ini.
              </p>
            </div>
            <span className="coord-badge-blue">
              <Icon name="inventory_2" size={14} weight={500} />
              4 Komoditas Utama
            </span>
          </div>

          <div className="coord-table-wrap">
            <table className="coord-table">
              <thead>
                <tr>
                  <th>Jenis Barang</th>
                  <th>Kebutuhan</th>
                  <th>Stok Posko</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredBoard.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="coord-table-empty">
                      Tidak ada komoditas yang cocok dengan pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredBoard.map((row) => (
                    <tr key={row.id} className={row.tone === 'danger' ? 'is-critical' : ''}>
                      <td>
                        <span className={`coord-row-name tone-${row.tone === 'danger' ? 'danger' : 'neutral'}`}>
                          <Icon name={row.icon} size={16} weight={500} />
                          {row.nama}
                        </span>
                      </td>
                      <td className="coord-cell-strong">{row.kebutuhan}</td>
                      <td>{row.stok}</td>
                      <td>
                        <span className={`coord-status-pill is-${row.tone}`}>
                          <Icon name={statusIcon[row.tone]} size={13} filled weight={550} />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="coord-board-foot">
            <p className="coord-reco">
              <strong>Rekomendasi AI:</strong> Ajukan pengadaan 150L Air Minum &amp; 20 Selimut ke
              mitra UMKM lokal.
            </p>
            <button type="button" className="link" onClick={() => onNavigate?.('stok')}>
              Lihat Stok Lengkap
              <Icon name="arrow_forward" size={15} weight={500} />
            </button>
          </div>
        </section>

        <section className="panel coord-reports">
          <div className="coord-panel-head">
            <div>
              <h2 className="coord-panel-title">Laporan Masuk Terbaru</h2>
              <p className="coord-panel-desc">
                Diekstrak otomatis oleh AI dari teks, suara, dan foto warga.
              </p>
            </div>
          </div>

          <div className="coord-report-list">
            {filteredReports.length === 0 ? (
              <p className="coord-table-empty">Tidak ada laporan yang cocok dengan pencarian.</p>
            ) : (
              filteredReports.map((report) => (
                <article key={report.id} className={`coord-report-card is-${report.tone}`}>
                  <div className="coord-report-top">
                    <span className={`coord-score-pill is-${report.tone}`}>
                      {report.tone === 'danger' && <Icon name="warning" size={12} filled weight={550} />}
                      {report.tone === 'warning' && <Icon name="warning" size={12} filled weight={550} />}
                      {report.tone === 'neutral' && <Icon name="info" size={12} filled weight={550} />}
                      {report.score}
                    </span>
                    <span className="coord-report-meta">
                      <Icon name={report.metaIcon} size={13} weight={480} />
                      {report.meta}
                    </span>
                  </div>
                  <h3 className="coord-report-title">{report.title}</h3>
                  <p className="coord-report-desc">{report.description}</p>
                </article>
              ))
            )}
          </div>

          <div className="coord-reports-foot">
            <button type="button" className="btn btn-primary coord-approve-full" onClick={openApprovals}>
              <Icon name="rule" size={18} weight={500} />
              {pendingApprovalCount > 0 ? `Buka Antrean Persetujuan (${pendingApprovalCount})` : 'Buka Antrean Persetujuan'}
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
