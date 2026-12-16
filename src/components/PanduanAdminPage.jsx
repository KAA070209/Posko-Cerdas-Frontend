import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'

const quickSteps = [
  {
    id: 'ringkasan',
    number: '01',
    title: 'Pantau ringkasan',
    description: 'Cek kartu statistik dan peringatan stok sebelum mengambil tindakan.',
    icon: 'monitoring',
    target: 'ringkasan',
  },
  {
    id: 'posko',
    number: '02',
    title: 'Perbarui posko',
    description: 'Pastikan data lokasi, penanggung jawab, dan kapasitas tetap valid.',
    icon: 'home',
    target: 'posko',
  },
  {
    id: 'stok',
    number: '03',
    title: 'Kelola stok logistik',
    description: 'Tambah mutasi barang dan tangani komoditas di bawah ambang minimum.',
    icon: 'inventory_2',
    target: 'stok',
  },
  {
    id: 'pengguna',
    number: '04',
    title: 'Atur pengguna & peran',
    description: 'Berikan akses sesuai tugas dan nonaktifkan akun yang tidak dipakai.',
    icon: 'manage_accounts',
    target: 'pengguna',
  },
  {
    id: 'audit',
    number: '05',
    title: 'Tinjau audit log',
    description: 'Verifikasi jejak perubahan penting di akhir setiap periode operasional.',
    icon: 'history',
    target: 'audit',
  },
]

const modules = [
  {
    id: 'ringkasan',
    icon: 'grid_view',
    title: 'Ringkasan Master',
    category: 'Operasional',
    target: 'ringkasan',
    summary: 'Pusat kontrol harian untuk melihat kondisi seluruh jaringan posko.',
    steps: [
      'Baca empat kartu statistik untuk gambaran posko, stok, relawan, dan pemasok.',
      'Gunakan kolom pencarian di header untuk memfilter tabel yang sedang dibuka.',
      'Periksa panel pemasok terbaru dan peringatan ambang stok minimum.',
    ],
    tip: 'Mulai setiap hari dari halaman ini agar prioritas penanganan jelas.',
  },
  {
    id: 'posko',
    icon: 'home',
    title: 'Manajemen Posko',
    category: 'Data Master',
    target: 'posko',
    summary: 'Kelola titik layanan, kapasitas, dan penanggung jawab di lapangan.',
    steps: [
      'Gunakan filter status atau cari nama posko untuk menemukan data dengan cepat.',
      'Ubah data posko melalui menu aksi pada baris yang bersangkutan.',
      'Perbarui kapasitas hunian dan sisa anggaran secara berkala.',
    ],
    tip: 'Perubahan status posko sebaiknya dicatat juga di audit log sebagai bentuk pertanggungjawaban.',
  },
  {
    id: 'stok',
    icon: 'inventory_2',
    title: 'Stok Logistik',
    category: 'Operasional',
    target: 'stok',
    summary: 'Pantau ketersediaan barang, mutasi, dan ambang minimum tiap komoditas.',
    steps: [
      'Filter stok berdasarkan kategori, posko, atau status ketersediaan.',
      'Catat setiap pemasukan dan pengeluaran pada tab mutasi.',
      'Prioritaskan komoditas berstatus kritis atau mendekati ambang minimum.',
    ],
    tip: 'Selalu selaraskan angka stok dengan bukti distribusi sebelum menyetujui pengeluaran.',
  },
  {
    id: 'relawan',
    icon: 'groups',
    title: 'Relawan',
    category: 'Operasional',
    target: 'relawan',
    summary: 'Lihat keberadaan tim, keahlian, dan status penugasan relawan.',
    steps: [
      'Saring relawan menurut posko, peran, atau status bertugas.',
      'Perbarui kontak dan keahlian agar koordinator mudah menghubungi tim.',
      'Tetapkan relawan baru pada posko yang kekurangan tenaga.',
    ],
    tip: 'Pastikan nomor kontak aktif sebelum membagikan tugas lapangan.',
  },
  {
    id: 'pemasok',
    icon: 'storefront',
    title: 'Katalog Pemasok UMKM',
    category: 'Data Master',
    target: 'pemasok',
    summary: 'Kelola daftar usaha lokal yang dapat memasok kebutuhan posko.',
    steps: [
      'Filter pemasok berdasarkan kategori barang dan status kerja sama.',
      'Perbarui harga dan ketersediaan saat terjadi kesepakatan baru.',
      'Gunakan tombol Ekspor CSV untuk kebutuhan pelaporan.',
    ],
    tip: 'Utamakan pemasok lokal yang aktif agar dampak bantuan tetap berada di wilayah sendiri.',
  },
  {
    id: 'pengguna',
    icon: 'manage_accounts',
    title: 'Pengguna & Peran',
    category: 'Keamanan',
    target: 'pengguna',
    summary: 'Atur akun sistem dan hak akses sesuai tanggung jawab masing-masing.',
    steps: [
      'Tambahkan pengguna baru melalui tombol Tambah Pengguna.',
      'Pilih peran yang paling sesuai dengan tugas di lapangan.',
      'Nonaktifkan akun yang tidak lagi dipakai dan tinjau daftar secara berkala.',
    ],
    tip: 'Setiap perubahan peran tercatat otomatis di halaman Audit Log.',
  },
  {
    id: 'audit',
    icon: 'history',
    title: 'Audit Log',
    category: 'Keamanan',
    target: 'audit',
    summary: 'Telusuri aktivitas pengguna dan perubahan data penting sistem.',
    steps: [
      'Saring catatan berdasarkan aksi, modul, atau status.',
      'Baca detail aktivitas untuk mengetahui Siapa melakukan apa dan kapan.',
      'Tindaklanjuti catatan berstatus Perlu Tinjau atau Gagal.',
      'Ekspor log ke CSV saat dibutuhkan untuk pelaporan.',
    ],
    tip: 'Simpan hasil ekspor log sebagai lampiran laporan pertanggungjawaban.',
  },
  {
    id: 'pengaturan',
    icon: 'settings',
    title: 'Pengaturan Sistem',
    category: 'Sistem',
    target: 'pengaturan',
    summary: 'Sesuaikan identitas aplikasi, tema, parameter AI, dan integrasi.',
    steps: [
      'Ubah nama aplikasi, ikon, dan tema warna pada tab Identitas.',
      'Sesuaikan parameter asisten AI di tab Konfigurasi AI.',
      'Simpan perubahan agar diterapkan ke seluruh layar.',
    ],
    tip: 'Gunakan tombol Reset untuk kembali ke pengaturan bawaan jika diperlukan.',
  },
]

const categories = ['Semua', 'Operasional', 'Data Master', 'Keamanan', 'Sistem']

const roles = [
  {
    id: 'admin',
    label: 'Admin / Super Admin',
    icon: 'admin_panel_settings',
    description: 'Pengelola utama seluruh data master dan konfigurasi sistem.',
    access: ['Kelola posko, stok, relawan, dan pemasok', 'Atur pengguna & peran', 'Ubah pengaturan sistem'],
  },
  {
    id: 'koordinator',
    label: 'Koordinator Posko',
    icon: 'supervisor_account',
    description: 'Bertanggung jawab atas operasional dan persetujuan di posko.',
    access: ['Pantau kebutuhan posko', 'Setujui distribusi & pembelian', 'Pantau rekomendasi AI'],
  },
  {
    id: 'relawan',
    label: 'Relawan',
    icon: 'volunteer_activism',
    description: 'Pelaksana tugas lapangan yang diperbarui oleh koordinator.',
    access: ['Lihat tugas yang diterima', 'Cek info distribusi', 'Perbarui status tugas'],
  },
  {
    id: 'pemasok',
    label: 'Pemasok UMKM',
    icon: 'storefront',
    description: 'Mitra lokal yang mengelola ketersediaan barang pesanan.',
    access: ['Terima pesanan', 'Setujui atau tolak pesanan', 'Perbarui ketersediaan barang'],
  },
  {
    id: 'auditor',
    label: 'Auditor',
    icon: 'fact_check',
    description: 'Pemeriksa jejak aktivitas tanpa mengubah data operasional.',
    access: ['Lihat audit log', 'Ekspor catatan audit', 'Tinjau perubahan peran'],
  },
  {
    id: 'pelapor',
    label: 'Pelapor (Warga)',
    icon: 'campaign',
    description: 'Warga yang menyampaikan kebutuhan bantuan ke posko.',
    access: ['Kirim laporan teks', 'Kirim laporan suara atau foto', 'Pantau status laporan'],
  },
]

const faqs = [
  {
    question: 'Bagaimana cara menambah pengguna baru?',
    answer:
      'Buka menu Pengguna & Peran, klik Tambah Pengguna, lalu isi nama, email, posko, dan peran. Simpan perubahan; aktivitas tersebut akan muncul di Audit Log.',
  },
  {
    question: 'Bagaimana mengetahui stok yang perlu segera ditangani?',
    answer:
      'Periksa panel Peringatan Ambang Stok Minimum di Ringkasan Master atau filter status pada halaman Stok Logistik. Komoditas kritis harus segera diverifikasi dan dicatat mutasinya.',
  },
  {
    question: 'Apakah perubahan pengaturan berlaku di semua halaman?',
    answer:
      'Ya. Nama aplikasi, ikon, dan tema warna yang disimpan pada Pengaturan Sistem langsung diterapkan ke seluruh layar, termasuk sidebar dan header.',
  },
  {
    question: 'Di mana saya dapat melihat siapa yang mengubah data?',
    answer:
      'Semua aksi penting tercatat di menu Audit Log. Gunakan filter aksi, modul, dan status untuk mencari catatan tertentu.',
  },
  {
    question: 'Bagaimana cara mengekspor data untuk pelaporan?',
    answer:
      'Halaman Katalog Pemasok UMKM, Pengguna & Peran, dan Audit Log menyediakan tombol Ekspor CSV. File yang diunduh dapat langsung dibuka di spreadsheet.',
  },
]

const glossary = [
  { term: 'Posko', definition: 'Titik layanan lapangan tempat bantuan diterima dan didistribusikan.' },
  { term: 'Mutasi stok', definition: 'Catatan pemasukan atau pengeluaran barang yang mengubah jumlah stok.' },
  { term: 'Ambang minimum', definition: 'Batas jumlah stok minimal; di bawah batas ini barang perlu segera ditambah.' },
  { term: 'Peran', definition: 'Kumpulan hak akses yang menentukan menu dan tindakan yang dapat dilakukan pengguna.' },
  { term: 'Audit log', definition: 'Riwayat aktivitas sistem yang digunakan untuk penelusuran dan akuntabilitas.' },
  { term: 'AI Agent', definition: 'Asisten otomatis yang membantu analisis kebutuhan dan rekomendasi penanganan.' },
]

function buildMarkdown(appName) {
  const lines = [
    `# Panduan Admin ${appName}`,
    '',
    '## Alur kerja singkat',
    ...quickSteps.map((step) => `${step.number}. ${step.title} — ${step.description}`),
    '',
    '## Panduan per modul',
    ...modules.flatMap((module) => [
      `### ${module.title}`,
      module.summary,
      ...module.steps.map((step) => `- ${step}`),
      `> Tips: ${module.tip}`,
      '',
    ]),
    '## Peran & hak akses',
    ...roles.flatMap((role) => [
      `### ${role.label}`,
      role.description,
      ...role.access.map((item) => `- ${item}`),
      '',
    ]),
    '## Pertanyaan umum',
    ...faqs.flatMap((faq) => [`**${faq.question}**`, faq.answer, '']),
    '## Glosarium',
    ...glossary.map((item) => `- **${item.term}:** ${item.definition}`),
  ]
  return `${lines.join('\n')}\n`
}

export default function PanduanAdminPage({ query, onQueryChange, onNavigate, notify, user, appName = 'Posko Cerdas' }) {
  const [category, setCategory] = useState('Semua')
  const [openModule, setOpenModule] = useState('ringkasan')
  const [openFaq, setOpenFaq] = useState(null)

  const term = query.trim().toLowerCase()
  const isSearching = term.length > 0

  const filteredModules = useMemo(
    () =>
      modules.filter((module) => {
        const cocokKategori = category === 'Semua' || module.category === category
        const cocokPencarian =
          !term ||
          [module.title, module.summary, module.category, ...module.steps, module.tip]
            .join(' ')
            .toLowerCase()
            .includes(term)
        return cocokKategori && cocokPencarian
      }),
    [category, term],
  )

  const filteredFaqs = useMemo(
    () =>
      faqs.filter((faq) =>
        !term || `${faq.question} ${faq.answer}`.toLowerCase().includes(term),
      ),
    [term],
  )

  const handleOpen = (target) => {
    onQueryChange('')
    onNavigate(target)
  }

  const handleDownload = () => {
    const blob = new Blob([buildMarkdown(appName)], { type: 'text/markdown;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'panduan-admin-posko-cerdas.md'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    notify('Panduan admin diunduh dalam format Markdown')
  }

  return (
    <div className="guide-page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Panduan Admin</h1>
          <p className="page-subtitle">
            Referensi cepat untuk mengelola posko, logistik, relawan, pengguna, dan jejak aktivitas
            sistem.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={() => handleOpen('audit')}>
            <Icon name="history" size={18} weight={480} />
            Lihat Audit Log
          </button>
          <button type="button" className="btn btn-primary" onClick={handleDownload}>
            <Icon name="download" size={18} weight={500} />
            Unduh Panduan
          </button>
        </div>
      </div>

      <section className="panel guide-hero">
        <div className="guide-hero-copy">
          <span className="guide-eyebrow">
            <Icon name="menu_book" size={15} weight={520} />
            Panduan resmi administrator
          </span>
          <h2 className="guide-hero-title">Kelola posko dengan langkah yang jelas dan konsisten</h2>
          <p className="guide-hero-text">
            Ikuti alur kerja singkat, lalu buka panduan tiap modul untuk detail tindakan. Panduan ini
            juga dapat diunduh sebagai berkas Markdown untuk dibagikan kepada tim.
          </p>
          <div className="guide-hero-chips">
            <span className="guide-chip">
              <Icon name="route" size={16} weight={500} />
              5 langkah utama
            </span>
            <span className="guide-chip">
              <Icon name="dashboard" size={16} weight={500} />
              8 modul sistem
            </span>
            <span className="guide-chip">
              <Icon name="schedule" size={16} weight={500} />
              ± 5 menit dibaca
            </span>
          </div>
        </div>
        <div className="guide-hero-art" aria-hidden="true">
          <span className="guide-hero-icon">
            <Icon name="menu_book" size={54} weight={420} />
          </span>
          <span className="guide-hero-art-label">Siap dipakai tim lapangan</span>
          <span className="guide-hero-art-line" />
          <span className="guide-hero-art-line is-short" />
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-head">
          <div>
            <h2 className="guide-section-title">Alur kerja singkat</h2>
            <p className="guide-section-desc">Lima langkah yang biasa dilakukan admin setiap hari.</p>
          </div>
        </div>
        <div className="guide-steps">
          {quickSteps.map((step) => (
            <button
              key={step.id}
              type="button"
              className="guide-step"
              onClick={() => handleOpen(step.target)}
            >
              <span className="guide-step-top">
                <span className="guide-step-icon">
                  <Icon name={step.icon} size={20} weight={500} />
                </span>
                <span className="guide-step-number">{step.number}</span>
              </span>
              <span className="guide-step-title">{step.title}</span>
              <span className="guide-step-desc">{step.description}</span>
              <span className="guide-step-link">
                Buka modul
                <Icon name="arrow_forward" size={15} weight={500} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-head">
          <div>
            <h2 className="guide-section-title">Panduan per modul</h2>
            <p className="guide-section-desc">
              Pilih kategori atau cari topik untuk melihat tindakan lengkap tiap halaman.
            </p>
          </div>
        </div>

        <div className="panel guide-toolbar">
          <label className="field guide-search">
            <span className="field-label">Cari topik panduan</span>
            <span className="input-icon">
              <Icon name="search" size={18} weight={460} />
              <input
                className="input"
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Contoh: stok, peran, audit..."
              />
            </span>
          </label>
          <div className="guide-categories" aria-label="Filter kategori panduan">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`guide-category ${category === item ? 'is-active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="guide-modules">
          {filteredModules.map((module) => {
            const expanded = isSearching || openModule === module.id
            return (
              <article key={module.id} className={`panel guide-module ${expanded ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="guide-module-head"
                  aria-expanded={expanded}
                  onClick={() => setOpenModule(expanded && !isSearching ? '' : module.id)}
                >
                  <span className="guide-module-icon">
                    <Icon name={module.icon} size={21} weight={500} />
                  </span>
                  <span className="guide-module-heading">
                    <span className="guide-module-title">{module.title}</span>
                    <span className="guide-module-summary">{module.summary}</span>
                  </span>
                  <span className="guide-module-tag">{module.category}</span>
                  <Icon
                    name="expand_more"
                    size={20}
                    weight={480}
                    className={`guide-module-chevron ${expanded ? 'is-open' : ''}`}
                  />
                </button>
                {expanded && (
                  <div className="guide-module-body">
                    <ol className="guide-step-list">
                      {module.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="guide-tip">
                      <Icon name="lightbulb" size={16} weight={500} />
                      <span>{module.tip}</span>
                    </p>
                    <button
                      type="button"
                      className="btn btn-info btn-sm"
                      onClick={() => handleOpen(module.target)}
                    >
                      Buka halaman
                      <Icon name="arrow_forward" size={16} weight={500} />
                    </button>
                  </div>
                )}
              </article>
            )
          })}
          {filteredModules.length === 0 && (
            <div className="panel guide-empty">
              <Icon name="search_off" size={26} weight={450} />
              <p>Tidak ada modul yang cocok. Coba kata kunci atau kategori lain.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  onQueryChange('')
                  setCategory('Semua')
                }}
              >
                Reset pencarian
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="guide-lower-grid">
        <section className="panel guide-roles">
          <div className="panel-head">
            <h2 className="panel-title">Peran & hak akses</h2>
            <span className="guide-panel-meta">6 peran</span>
          </div>
          <div className="guide-role-list">
            {roles.map((role) => {
              const isCurrent = user && user.role === role.id
              return (
                <div key={role.id} className={`guide-role ${isCurrent ? 'is-current' : ''}`}>
                  <span className="guide-role-icon">
                    <Icon name={role.icon} size={19} weight={500} />
                  </span>
                  <div className="guide-role-content">
                    <div className="guide-role-heading">
                      <span className="guide-role-title">{role.label}</span>
                      {isCurrent && <span className="guide-role-badge">Peran Anda</span>}
                    </div>
                    <p className="guide-role-desc">{role.description}</p>
                    <div className="guide-role-access">
                      {role.access.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="panel guide-faq">
          <div className="panel-head">
            <h2 className="panel-title">Pertanyaan umum</h2>
            <span className="guide-panel-meta">{filteredFaqs.length} pertanyaan</span>
          </div>
          <div className="guide-faq-list">
            {filteredFaqs.map((faq, index) => {
              const expanded = isSearching || openFaq === index
              return (
                <div key={faq.question} className={`guide-faq-item ${expanded ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="guide-faq-question"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded && !isSearching ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <Icon
                      name="expand_more"
                      size={19}
                      weight={480}
                      className={`guide-module-chevron ${expanded ? 'is-open' : ''}`}
                    />
                  </button>
                  {expanded && <p className="guide-faq-answer">{faq.answer}</p>}
                </div>
              )
            })}
            {filteredFaqs.length === 0 && (
              <p className="guide-faq-empty">Tidak ada pertanyaan yang cocok dengan pencarian.</p>
            )}
          </div>
        </section>
      </div>

      <section className="panel guide-glossary">
        <div className="panel-head">
          <h2 className="panel-title">Istilah penting</h2>
          <span className="guide-panel-meta">Glosarium</span>
        </div>
        <div className="guide-glossary-grid">
          {glossary.map((item) => (
            <div key={item.term} className="guide-glossary-item">
              <dt>{item.term}</dt>
              <dd>{item.definition}</dd>
            </div>
          ))}
        </div>
      </section>

      <section className="panel guide-help">
        <span className="guide-help-icon">
          <Icon name="support_agent" size={26} weight={480} />
        </span>
        <div className="guide-help-copy">
          <h2 className="guide-help-title">Masih membutuhkan bantuan?</h2>
          <p className="guide-help-text">
            Tanyakan pada Asisten AI Posko Cerdas atau periksa jejak aktivitas terbaru jika ada
            perubahan yang belum Anda kenali.
          </p>
        </div>
        <div className="guide-help-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => notify('Membuka Asisten AI Posko Cerdas')}
          >
            <Icon name="smart_toy" size={18} weight={500} />
            Tanya Asisten AI
          </button>
          <button type="button" className="btn btn-primary" onClick={() => handleOpen('audit')}>
            <Icon name="history" size={18} weight={480} />
            Cek aktivitas terbaru
          </button>
        </div>
      </section>
    </div>
  )
}
