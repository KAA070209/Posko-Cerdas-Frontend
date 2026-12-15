import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import './landing.css'

const features = [
  {
    icon: 'document_scanner',
    title: 'Ekstraksi Laporan Otomatis',
    desc: 'Verifikasi cepat dokumen laporan dan ribuan percakapan lapangan menjadi data terstruktur. Agen AI menandai data yang tidak wajar untuk ditinjau sebelum diproses.',
  },
  {
    icon: 'route',
    title: 'Rencana Distribusi & Pengesahan Relawan',
    desc: 'Sistem mencatat kehadiran, menugaskan relawan, dan menghasilkan rute usulan dari posko ke lokasi terdampak.',
  },
  {
    icon: 'storefront',
    title: 'Pengadaan Lokal UMKM dengan PO Wajib Disetujui',
    desc: 'Setiap order ke UMKM lokal menerbitkan PO resmi. Tidak ada pembayaran tanpa persetujuan eksplisit koordinator.',
  },
  {
    icon: 'account_balance_wallet',
    title: 'Anggaran Otonom & Gerbang Persetujuan Manusia',
    desc: 'Agen AI dapat mengusulkan alokasi dalam batas anggaran, tetapi pencairan hanya terjadi setelah koordinator menyetujui.',
  },
  {
    icon: 'receipt_long',
    title: 'Jejak Agen & Bukti Donasi (Ledger) yang Dapat Diaudit',
    desc: 'Semua keputusan agen dan transaksi UMKM tercatat dalam ledger transparan — dapat diperiksa kapan pun.',
  },
]

const steps = [
  {
    icon: 'campaign',
    title: 'Warga Melapor Tanpa Login',
    desc: 'Warga mengirim laporan kebutuhan lewat formulir publik. Agen AI merangkumnya — tanpa perlu akun, tanpa perlu antre.',
  },
  {
    icon: 'auto_awesome',
    title: 'Agen AI Memprioritaskan & Menyusun Rencana',
    desc: 'Laporan diverifikasi, dipetakan prioritasnya, dan disusun menjadi rencana distribusi yang siap dieksekusi.',
  },
  {
    icon: 'task_alt',
    title: 'Koordinator Menyetujui & Mencatat',
    desc: 'Koordinator meninjau rekomendasi AI lalu menyetujui PO untuk UMKM lokal atau penugasan distribusi relawan.',
  },
  {
    icon: 'local_shipping',
    title: 'Relawan & UMKM Menggulirkan Bantuan',
    desc: 'Relawan mengeksekusi dan mengunggah bukti distribusi. Semua bukti terarsip rapi dan siap diaudit kapan pun.',
  },
]

const roles = [
  {
    icon: 'hub',
    title: 'Koordinator Posko',
    desc: 'Mengelola kebutuhan posko, menyetujui PO UMKM, memantau dashboard, dan menandatangani laporan.',
  },
  {
    icon: 'volunteer_activism',
    title: 'Relawan',
    desc: 'Menerima daftar tugas dan rencana distribusi, mengunggah bukti, serta mengirim laporan lapangan.',
  },
  {
    icon: 'storefront',
    title: 'Pemasok UMKM',
    desc: 'Menerima PO resmi dari koordinator, memperbarui stok, dan mengirim konfirmasi suplai.',
  },
  {
    icon: 'campaign',
    title: 'Pelapor Warga',
    desc: 'Melaporkan kebutuhan secara cepat lewat laporan publik tanpa perlu akun.',
  },
  {
    icon: 'admin_panel_settings',
    title: 'Admin Sistem',
    desc: 'Mengelola konfigurasi, pengguna, integrasi, dan audit log sistem.',
  },
]

const comparisonRows = [
  {
    label: 'Ekstraksi Laporan',
    bad: 'Data terpisah-pisah, chat sulit dicari, mudah hilang, dan koordinasi manual.',
    good: 'Laporan diringkas otomatis, cepat, konsisten, dan akurat.',
  },
  {
    label: 'Pengadaan UMKM',
    bad: 'Bergantung pada donatur luar, waktu pengadaan tak terukur, harga bisa markup.',
    good: 'Sourcing lokal UMKM dengan harga jelas, transparan, PO resmi dan terverifikasi.',
  },
  {
    label: 'Kendali Koordinasi',
    bad: 'Keputusan besar diambil tanpa catatan tertulis sehingga sulit diaudit.',
    good: 'Agen AI mengusulkan; koordinator memegang keputusan akhir dan bertanggung jawab.',
  },
  {
    label: 'Akuntabilitas',
    bad: 'Laporan verbal, bukti susah dilacak, dan data tidak konsisten.',
    good: 'Bukti tersimpan otomatis, setiap transaksi terekam dan dapat diaudit.',
  },
]

const guards = [
  {
    key: 'A',
    icon: 'psychology',
    title: 'Kendali AI',
    desc: 'Ekstraksi data, rekomendasi urutan distribusi, dan rekomendasi pengadaan awal. AI tidak menyetujui pengeluaran.',
  },
  {
    key: 'B',
    icon: 'account_balance',
    title: 'Penyusunan Dana Otonom',
    desc: 'Alokasi anggaran untuk tiap posko ditentukan oleh koordinator, bukan oleh agen AI.',
  },
  {
    key: 'C',
    icon: 'bolt',
    title: 'Aksi Ringan (Anggaran Otonom)',
    desc: 'Agen hanya bisa mengusulkan alokasi di bawah pagu. Pencairan tetap membutuhkan persetujuan.',
  },
  {
    key: 'D',
    icon: 'gavel',
    title: 'Aksi Berisiko (PO Wajib Persetujuan)',
    desc: 'Setiap PO nyata dan pencairan dana ke rekening UMKM dikunci penuh oleh persetujuan koordinator.',
  },
]

const faqs = [
  {
    q: 'Apakah Agen AI bisa mengambil keputusan akhir tanpa persetujuan?',
    a: 'Tidak. Semua pengeluaran nyata dan PO wajib disetujui oleh koordinator posko. Agen AI hanya menyusun rekomendasi dan prioritas.',
  },
  {
    q: 'Bagaimana warga melaporkan kebutuhan darurat?',
    a: 'Warga dapat melapor melalui formulir publik tanpa login, atau koordinator menambahkan data laporan manual dari laporan lapangan.',
  },
  {
    q: 'Bagaimana jika AI salah memetakan laporan?',
    a: 'Laporan yang dinilai ambigu ditandai “Butuh Peninjauan” dan harus diverifikasi koordinator sebelum diproses lebih lanjut.',
  },
  {
    q: 'Apakah sistem tetap bisa diakses saat internet lemah?',
    a: 'Ya. Koordinator dapat mengelola stok, relawan, dan menyimpan draft laporan saat offline. Sinkronisasi berjalan otomatis saat kembali terhubung.',
  },
]

const footerColumns = [
  {
    title: 'Navigasi',
    links: [
      { label: 'Fitur Utama', href: '#fitur-utama' },
      { label: 'Cara Kerja', href: '#cara-kerja' },
      { label: 'Ekosistem', href: '#ekosistem' },
      { label: 'Keamanan & Kendali', href: '#keamanan' },
    ],
  },
  {
    title: 'Sumber Daya',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Laporan Transparansi', href: '#keamanan' },
      { label: 'Panduan Pengguna', action: 'login' },
      { label: 'Katalog UMKM', action: 'login' },
    ],
  },
  {
    title: 'Akses Cepat',
    links: [
      { label: 'Login Koordinator', action: 'login' },
      { label: 'Masuk Dashboard', action: 'login' },
      { label: 'Daftar Posko', action: 'register' },
      { label: 'Lapor Kebutuhan', action: 'report' },
    ],
  },
]

const initialReport = {
  name: '',
  location: '',
  category: 'Makanan & Air Bersih',
  detail: '',
}

function SectionHead({ eyebrow, title, desc }) {
  return (
    <div className="lp-section-head">
      <p className="lp-eyebrow">{eyebrow}</p>
      <h2 className="lp-section-title">{title}</h2>
      {desc && <p className="lp-section-desc">{desc}</p>}
    </div>
  )
}

export default function LandingPage({
  appName = 'Posko Cerdas',
  onLogin,
  onRegister,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [reportOpen, setReportOpen] = useState(false)
  const [report, setReport] = useState(initialReport)
  const [reportError, setReportError] = useState('')
  const [reportTicket, setReportTicket] = useState('')

  const brandName = appName.trim() || 'Posko Cerdas'
  const brandWords = brandName.split(' ')
  const brandFirst = brandWords[0]
  const brandRest = brandWords.slice(1).join(' ')
  const year = new Date().getFullYear()

  const openReport = () => {
    setReport(initialReport)
    setReportError('')
    setReportTicket('')
    setReportOpen(true)
    setMenuOpen(false)
  }

  const closeReport = () => {
    setReportOpen(false)
    setReportError('')
    setReportTicket('')
  }

  useEffect(() => {
    if (!reportOpen) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setReportOpen(false)
        setReportError('')
        setReportTicket('')
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [reportOpen])

  const updateReport = (key) => (event) => {
    setReport((current) => ({ ...current, [key]: event.target.value }))
    setReportError('')
  }

  const submitReport = (event) => {
    event.preventDefault()
    if (!report.location.trim()) {
      setReportError('Mohon isi lokasi kebutuhan agar bantuan tepat sasaran.')
      return
    }
    if (report.detail.trim().length < 12) {
      setReportError('Tuliskan rincian kebutuhan minimal 12 karakter.')
      return
    }
    const ticket = `LPR-${year}-${Math.floor(1000 + Math.random() * 9000)}`
    setReportError('')
    setReportTicket(ticket)
  }

  const handleFooterLink = (link) => (event) => {
    if (link.href) return
    event.preventDefault()
    if (link.action === 'login') onLogin?.()
    else if (link.action === 'register') onRegister?.()
    else if (link.action === 'report') openReport()
  }

  return (
    <div className="lp">
      <header className="lp-header">
        <div className="lp-header-inner">
          <a className="lp-brand" href="#beranda" onClick={() => setMenuOpen(false)}>
            <span className="lp-brand-mark">
              <Icon name="warehouse" size={22} filled weight={500} />
            </span>
            <span className="lp-brand-text">
              <span className="lp-brand-strong">{brandFirst}</span>
              {brandRest && <span className="lp-brand-accent">{brandRest}</span>}
            </span>
          </a>

          <nav className={`lp-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navigasi utama">
            <a href="#fitur-utama" onClick={() => setMenuOpen(false)}>
              Fitur Utama
            </a>
            <a href="#cara-kerja" onClick={() => setMenuOpen(false)}>
              Cara Kerja
            </a>
            <a href="#ekosistem" onClick={() => setMenuOpen(false)}>
              Ekosistem
            </a>
            <button
              type="button"
              className="lp-nav-login"
              onClick={() => {
                setMenuOpen(false)
                onLogin?.()
              }}
            >
              Masuk
            </button>
          </nav>

          <div className="lp-header-actions">
            <button type="button" className="lp-btn lp-btn-ghost lp-btn-header" onClick={onLogin}>
              Masuk
            </button>
            <button
              type="button"
              className="lp-btn lp-btn-primary lp-btn-header"
              onClick={onRegister}
            >
              <Icon name="login" size={18} weight={500} />
              Login / Daftar Posko
            </button>
            <button
              type="button"
              className={`lp-menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="lp-hero" id="beranda">
          <div className="lp-hero-glow" aria-hidden="true" />
          <div className="lp-container lp-hero-inner">
            <div className="lp-hero-copy">
              <span className="lp-pill">
                <Icon name="auto_awesome" size={16} filled weight={500} />
                Kolaborasi Human-AI untuk Tanggap Darurat
              </span>
              <h1 className="lp-hero-title">
                Koordinasi Bantuan Bencana &amp; Pendanaan UMKM Lokal{' '}
                <span>Lebih Cepat dan Transparan</span>
              </h1>
              <p className="lp-hero-lead">
                Agen AI membantu merapikan prioritas bantuan, sementara keputusan akhir dan
                pendanaan tetap dikendalikan penuh oleh koordinator posko.
              </p>

              <div className="lp-hero-actions">
                <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={onRegister}>
                  Login / Daftar Posko
                  <Icon name="arrow_forward" size={19} weight={500} />
                </button>
                <button type="button" className="lp-btn lp-btn-ghost lp-btn-lg" onClick={onLogin}>
                  <Icon name="grid_view" size={18} weight={500} />
                  Masuk Dashboard
                </button>
              </div>

              <div className="lp-trust">
                <span className="lp-trust-item">
                  <Icon name="verified_user" size={18} filled weight={500} />
                  Pendanaan Manusiawi Wajib
                </span>
                <span className="lp-trust-item">
                  <Icon name="receipt_long" size={18} weight={500} />
                  Bukti Donasi Dapat Dilacak
                </span>
              </div>
            </div>

            <div className="lp-preview">
              <div className="lp-preview-orbit" aria-hidden="true" />
              <article className="lp-preview-card" aria-label="Contoh antrean pendanaan koordinator">
                <header className="lp-preview-head">
                  <span className="lp-preview-icon">
                    <Icon name="account_balance_wallet" size={22} filled weight={500} />
                  </span>
                  <div className="lp-preview-meta">
                    <p className="lp-preview-title">Antrean Pendanaan Koordinator</p>
                    <p className="lp-preview-sub">
                      Posko Utama Sektor A <span>•</span>{' '}
                      <span className="lp-live">
                        <span className="lp-live-dot" aria-hidden="true" />
                        Real-time
                      </span>
                    </p>
                  </div>
                  <span className="lp-badge lp-badge-danger">1 Kritis</span>
                </header>

                <div className="lp-alert">
                  <span className="lp-alert-icon">
                    <Icon name="crisis_alert" size={20} filled weight={500} />
                  </span>
                  <div className="lp-alert-body">
                    <div className="lp-alert-top">
                      <span>Deteksi Dini Agen AI</span>
                      <span className="lp-alert-time">2 menit lalu</span>
                    </div>
                    <p className="lp-alert-title">Air Minum Kritis di Dusun Timur</p>
                    <p className="lp-alert-text">
                      Kebutuhan 300 L/hari, stok tersisa 80 L. Agen AI memprioritaskan 200 L untuk
                      pengungsi anak.
                    </p>
                  </div>
                </div>

                <div className="lp-order">
                  <div className="lp-order-top">
                    <div>
                      <p className="lp-order-label">PO-UMKM-128 • Warung Bu Sari</p>
                      <p className="lp-order-detail">18 L × Rp 6.500 + Biaya Antar Rp 13.000</p>
                    </div>
                    <p className="lp-order-price">Rp 130.000</p>
                  </div>
                  <div className="lp-order-status">
                    <span className="lp-badge lp-badge-warning">Menunggu Persetujuan</span>
                    <span className="lp-order-ref">Ref: INV-2026-08</span>
                  </div>
                  <div className="lp-order-actions">
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary lp-btn-sm"
                      onClick={onLogin}
                    >
                      Setujui PO &amp; Tandai Darurat
                    </button>
                    <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={onLogin}>
                      Tinjau
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-white" id="fitur-utama">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="Fitur Utama"
                title="Dirancang untuk Kecepatan Lapangan & Akuntabilitas Penuh"
                desc="Lima pilar teknologi yang menghubungkan lapangan darurat warga, pemasok UMKM lokal, dan kendali penuh koordinator posko."
              />
            </Reveal>

            <div className="lp-feature-grid">
              {features.map((feature, index) => (
                <Reveal
                  as="article"
                  className="lp-card lp-feature-card"
                  key={feature.title}
                  delay={index * 90}
                >
                  <span className="lp-icon-tile">
                    <Icon name={feature.icon} size={22} filled weight={450} />
                  </span>
                  <h3 className="lp-card-title">
                    <span className="lp-feature-num">{index + 1}.</span> {feature.title}
                  </h3>
                  <p className="lp-card-text">{feature.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-soft" id="cara-kerja">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="Cara Kerja"
                title="Alur Koordinasi 4 Langkah yang Sederhana"
                desc="Dari laporan warga di lapangan hingga bukti distribusi, semua terlihat dalam satu alur kerja yang terintegrasi dan dapat dipertanggungjawabkan."
              />
            </Reveal>

            <div className="lp-step-grid">
              {steps.map((step, index) => (
                <Reveal
                  as="article"
                  className="lp-step"
                  key={step.title}
                  delay={index * 100}
                >
                  <div className="lp-step-top">
                    <span className="lp-icon-tile">
                      <Icon name={step.icon} size={22} filled weight={450} />
                    </span>
                    <span className="lp-step-num">0{index + 1}</span>
                  </div>
                  <h3 className="lp-step-title">{step.title}</h3>
                  <p className="lp-card-text">{step.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-white" id="ekosistem">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="Ekosistem Peran"
                title="Satu Platform untuk Seluruh Pihak Terkait"
                desc="Setiap peran memiliki antarmuka dan hak akses yang disesuaikan agar koordinasi berjalan tanpa tumpang tindih."
              />
            </Reveal>

            <div className="lp-role-grid">
              {roles.map((role, index) => (
                <Reveal
                  as="article"
                  className="lp-card lp-role-card"
                  key={role.title}
                  delay={index * 80}
                >
                  <span className="lp-icon-tile is-soft">
                    <Icon name={role.icon} size={22} filled weight={450} />
                  </span>
                  <h3 className="lp-role-title">{role.title}</h3>
                  <p className="lp-card-text">{role.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-soft" id="perbandingan">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="Perbandingan Pendekatan"
                title="Mengapa Posko Cerdas?"
                desc="Mengubah hambatan koordinasi manual dan pendanaan lambat saat tanggap darurat."
              />
            </Reveal>

            <div className="lp-compare-grid">
              <Reveal as="article" className="lp-compare-card" variant="left">
                <div className="lp-compare-head">
                  <div>
                    <p className="lp-compare-title">Pendekatan Konvensional</p>
                    <p className="lp-compare-tag">Spontan &amp; berbasis WhatsApp</p>
                  </div>
                  <span className="lp-compare-mark is-bad">
                    <Icon name="close" size={19} weight={600} />
                  </span>
                </div>
                <div className="lp-compare-rows">
                  {comparisonRows.map((row) => (
                    <div className="lp-compare-row" key={row.label}>
                      <span className="lp-compare-icon is-bad">
                        <Icon name="close" size={15} weight={600} />
                      </span>
                      <div>
                        <p className="lp-compare-label">{row.label}</p>
                        <p className="lp-compare-text">{row.bad}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal as="article" className="lp-compare-card is-featured" variant="right" delay={120}>
                <div className="lp-compare-head">
                  <div>
                    <p className="lp-compare-title">Posko Cerdas</p>
                    <p className="lp-compare-tag">Platform terintegrasi</p>
                  </div>
                  <span className="lp-compare-mark is-good">
                    <Icon name="verified" size={19} filled weight={500} />
                  </span>
                </div>
                <div className="lp-compare-rows">
                  {comparisonRows.map((row) => (
                    <div className="lp-compare-row" key={row.label}>
                      <span className="lp-compare-icon is-good">
                        <Icon name="check" size={15} weight={600} />
                      </span>
                      <div>
                        <p className="lp-compare-label">{row.label}</p>
                        <p className="lp-compare-text">{row.good}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-white" id="keamanan">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="Kendali Manusia & Anggaran Otonom"
                title="Keamanan & Kendali Penuh di Tangan Manusia"
                desc="Pendekatan berlapis: manusia tetap mengendalikan setiap keputusan, sementara AI mempercepat kerja."
              />
            </Reveal>

            <div className="lp-guard-grid">
              {guards.map((guard, index) => (
                <Reveal
                  as="article"
                  className="lp-guard-card"
                  key={guard.key}
                  delay={index * 90}
                >
                  <span className="lp-guard-key">{guard.key}</span>
                  <span className="lp-guard-icon">
                    <Icon name={guard.icon} size={19} weight={500} />
                  </span>
                  <h3 className="lp-guard-title">{guard.title}</h3>
                  <p className="lp-card-text">{guard.desc}</p>
                </Reveal>
              ))}
            </div>

            <Reveal variant="fade-up" delay={120}>
              <div className="lp-transparency">
                <span className="lp-transparency-icon">
                  <Icon name="verified_user" size={24} filled weight={500} />
                </span>
                <div className="lp-transparency-copy">
                  <p className="lp-transparency-title">Transparansi &amp; Skala Simulasi</p>
                  <p className="lp-transparency-text">
                    Posko Cerdas diuji dalam skenario bencana terukur: 4 posko, 12 relawan, dan
                    pendanaan UMKM lokal. Seluruh transaksi terekam di audit trail sehingga tidak ada
                    yang bisa diubah diam-diam.
                  </p>
                </div>
                <div className="lp-transparency-stats">
                  <span><strong>4</strong> Posko</span>
                  <span><strong>12</strong> Relawan</span>
                  <span><strong>6</strong> UMKM</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="lp-section lp-section-soft" id="faq">
          <div className="lp-container">
            <Reveal variant="fade-up">
              <SectionHead
                eyebrow="FAQ"
                title="Pertanyaan yang Sering Diajukan"
                desc="Jawaban singkat untuk hal-hal yang paling sering ditanyakan koordinator dan warga."
              />
            </Reveal>

            <div className="lp-faq-grid">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index
                return (
                  <Reveal
                    as="article"
                    className={`lp-faq-item ${isOpen ? 'is-open' : ''}`}
                    key={item.q}
                    delay={index * 70}
                  >
                    <button
                      type="button"
                      className="lp-faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{item.q}</span>
                      <Icon name={isOpen ? 'remove' : 'add'} size={19} weight={500} />
                    </button>
                    {isOpen && <p className="lp-faq-answer">{item.a}</p>}
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="lp-cta-wrap">
          <div className="lp-container">
            <Reveal variant="scale">
              <div className="lp-cta">
                <div className="lp-cta-copy">
                  <h2 className="lp-cta-title">Siap Mempercepat Koordinasi Posko &amp; Pendanaan Lokal?</h2>
                  <p className="lp-cta-text">
                    Coba simulasi dashboard Posko Cerdas atau kirim laporan kebutuhan warga sekarang
                    juga.
                  </p>
                </div>
                <div className="lp-cta-actions">
                  <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={onLogin}>
                    <Icon name="grid_view" size={18} weight={500} />
                    Coba Demo Dashboard
                  </button>
                  <button type="button" className="lp-btn lp-btn-light lp-btn-lg" onClick={openReport}>
                    <Icon name="campaign" size={18} weight={500} />
                    Lapor Kebutuhan
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-container">
          <div className="lp-footer-grid">
            <div className="lp-footer-brand">
              <a className="lp-brand is-footer" href="#beranda">
                <span className="lp-brand-mark">
                  <Icon name="warehouse" size={22} filled weight={500} />
                </span>
                <span className="lp-brand-text">
                  <span className="lp-brand-strong">{brandFirst}</span>
                  {brandRest && <span className="lp-brand-accent">{brandRest}</span>}
                </span>
              </a>
              <p className="lp-footer-desc">
                Platform koordinasi bantuan bencana &amp; pemberdayaan UMKM lokal berbasis Human-AI.
                Dibangun untuk keputusan yang cepat, manusiawi, dan dapat diaudit.
              </p>
              <div className="lp-footer-badge">
                <Icon name="lock" size={15} weight={500} />
                Akses terenkripsi • Standar darurat nasional
              </div>
            </div>

            {footerColumns.map((column) => (
              <div className="lp-footer-col" key={column.title}>
                <p className="lp-footer-title">{column.title}</p>
                <ul className="lp-footer-links">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href || '#beranda'} onClick={handleFooterLink(link)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lp-footer-bottom">
            <p>© {year} {brandName}. Seluruh hak cipta dilindungi.</p>
            <div className="lp-footer-legal">
              <a href="#beranda">Kebijakan Privasi</a>
              <a href="#beranda">Syarat &amp; Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>

      {reportOpen && (
        <div
          className="lp-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeReport()
          }}
        >
          <div
            className="lp-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lp-report-title"
          >
            <div className="lp-modal-head">
              <div>
                <p className="lp-modal-kicker">Laporan Publik</p>
                <h2 className="lp-modal-title" id="lp-report-title">
                  Lapor Kebutuhan Warga
                </h2>
              </div>
              <button
                type="button"
                className="lp-modal-close"
                aria-label="Tutup formulir laporan"
                onClick={closeReport}
              >
                <Icon name="close" size={20} weight={500} />
              </button>
            </div>

            {reportTicket ? (
              <div className="lp-report-success" role="status">
                <span className="lp-report-success-icon">
                  <Icon name="check_circle" size={36} filled weight={500} />
                </span>
                <h3>Laporan terkirim</h3>
                <p>
                  Nomor tiket <strong>{reportTicket}</strong>. Koordinator posko terdekat akan
                  meninjau laporan Anda dan meneruskan bantuan yang dibutuhkan.
                </p>
                <button type="button" className="lp-btn lp-btn-primary" onClick={closeReport}>
                  Tutup
                </button>
              </div>
            ) : (
              <form className="lp-report-form" onSubmit={submitReport} noValidate>
                <p className="lp-modal-sub">
                  Tanpa login. Agen AI akan merangkum laporan dan meneruskannya ke koordinator
                  posko terdekat.
                </p>

                <div className="lp-field-row">
                  <label className="lp-field">
                    Nama pelapor (opsional)
                    <input
                      className="lp-input"
                      type="text"
                      value={report.name}
                      onChange={updateReport('name')}
                      placeholder="Nama Anda"
                      autoComplete="name"
                    />
                  </label>
                  <label className="lp-field">
                    Lokasi kebutuhan
                    <input
                      className="lp-input"
                      type="text"
                      value={report.location}
                      onChange={updateReport('location')}
                      placeholder="Dusun / RT / RW"
                      autoFocus
                    />
                  </label>
                </div>

                <label className="lp-field">
                  Kategori kebutuhan
                  <select
                    className="lp-input lp-select"
                    value={report.category}
                    onChange={updateReport('category')}
                  >
                    <option>Makanan &amp; Air Bersih</option>
                    <option>Kesehatan &amp; Obat</option>
                    <option>Sandang &amp; Selimut</option>
                    <option>Tempat Tinggal Sementara</option>
                    <option>Lainnya</option>
                  </select>
                </label>

                <label className="lp-field">
                  Rincian kebutuhan
                  <textarea
                    className="lp-input lp-textarea"
                    rows={4}
                    value={report.detail}
                    onChange={updateReport('detail')}
                    placeholder="Contoh: 30 pengungsi anak membutuhkan air minum dan selimut malam ini."
                  />
                </label>

                {reportError && (
                  <p className="lp-report-error" role="alert">
                    <Icon name="error" size={16} weight={500} />
                    {reportError}
                  </p>
                )}

                <button type="submit" className="lp-btn lp-btn-primary lp-report-submit">
                  <Icon name="send" size={17} weight={500} />
                  Kirim Laporan
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
