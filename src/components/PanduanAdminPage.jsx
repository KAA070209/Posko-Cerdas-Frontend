import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'

const quickSteps = [
  { id: 'ringkasan', number: '01', title: 'Pantau ringkasan', description: 'Cek kartu statistik dan peringatan stok sebelum mengambil tindakan.', icon: 'monitoring', target: 'ringkasan' },
  { id: 'posko', number: '02', title: 'Perbarui posko', description: 'Pastikan data lokasi, penanggung jawab, dan kapasitas tetap valid.', icon: 'home', target: 'posko' },
  { id: 'stok', number: '03', title: 'Kelola stok logistik', description: 'Tambah mutasi barang dan tangani komoditas di bawah ambang minimum.', icon: 'inventory_2', target: 'stok' },
  { id: 'pengguna', number: '04', title: 'Atur pengguna & peran', description: 'Berikan akses sesuai tugas dan nonaktifkan akun yang tidak dipakai.', icon: 'manage_accounts', target: 'pengguna' },
  { id: 'audit', number: '05', title: 'Tinjau audit log', description: 'Periksa jejak perubahan penting untuk kontrol dan transparansi.', icon: 'history', target: 'audit' },
]

const modules = [
  { id: 'ringkasan', category: 'operasional', icon: 'space_dashboard', title: 'Ringkasan / Dashboard', summary: 'Memantau kondisi operasional posko secara cepat.', steps: ['Baca kartu statistik untuk melihat angka penting.', 'Gunakan pencarian global untuk menemukan posko, stok, atau pemasok.', 'Tindak lanjuti peringatan stok dari panel bawah.'], tip: 'Gunakan tombol Tambah Data Baru untuk memilih form yang ingin diisi.', target: 'ringkasan' },
  { id: 'posko', category: 'operasional', icon: 'home', title: 'Manajemen Posko', summary: 'Mengelola data posko, kapasitas, dan penanggung jawab.', steps: ['Buka menu Posko dari sidebar.', 'Gunakan filter status/tugas untuk mempersempit daftar.', 'Klik Tambah Posko atau aksi Edit pada baris posko.'], tip: 'Posko dengan tugas distribusi aktif tidak dapat dihapus.', target: 'posko' },
  { id: 'stok', category: 'operasional', icon: 'inventory_2', title: 'Stok Logistik', summary: 'Mencatat persediaan barang dan mutasi stok per posko.', steps: ['Pilih posko/kategori/status untuk menyaring data.', 'Gunakan Tambah Barang Baru atau Update untuk memperbarui stok.', 'Pantau status Kritis dan tanggal kedaluwarsa.'], tip: 'Ekspor CSV bila perlu rekap manual.', target: 'stok' },
  { id: 'relawan', category: 'operasional', icon: 'volunteer_activism', title: 'Relawan', summary: 'Mengatur data relawan, peran lapangan, dan ketersediaan.', steps: ['Buka menu Relawan.', 'Gunakan filter peran, status, dan posko tugas.', 'Tambah atau edit relawan melalui form popup.'], tip: 'Relawan bertugas aktif tidak bisa dihapus.', target: 'relawan' },
  { id: 'pemasok', category: 'operasional', icon: 'storefront', title: 'Katalog Pemasok UMKM', summary: 'Mendata pemasok lokal untuk kebutuhan pengadaan darurat.', steps: ['Buka Katalog Pemasok UMKM.', 'Filter berdasarkan kategori atau status aktif.', 'Tambah pemasok atau kelola item/harga lewat modal.'], tip: 'Pemasok nonaktif tidak dipakai dalam pencocokan otomatis.', target: 'pemasok' },
  { id: 'pengguna', category: 'administrasi', icon: 'group', title: 'Pengguna & Peran', summary: 'Mengelola akun dan hak akses sesuai tanggung jawab.', steps: ['Buka menu Pengguna & Peran.', 'Gunakan Tambah Pengguna untuk akun baru.', 'Ubah peran/status lewat menu aksi pada baris pengguna.'], tip: 'Berikan hak akses minimum yang dibutuhkan (least privilege).', target: 'pengguna' },
  { id: 'audit', category: 'administrasi', icon: 'history', title: 'Audit Log Sistem', summary: 'Melihat riwayat aktivitas penting untuk penelusuran.', steps: ['Buka menu Audit Log Sistem.', 'Filter berdasarkan aksi, modul, atau kata kunci.', 'Gunakan hasil log saat verifikasi perubahan data.'], tip: 'Audit log membantu saat ada data berubah tanpa sepengetahuan Anda.', target: 'audit' },
  { id: 'asisten', category: 'administrasi', icon: 'smart_toy', title: 'Asisten AI', summary: 'Mendapat rekomendasi operasional dari data yang ada di sistem.', steps: ['Klik tombol Asisten AI di topbar.', 'Pilih prompt cepat atau ketik pertanyaan Anda.', 'Gunakan tombol aksi pada jawaban untuk membuka modul terkait.'], tip: 'Asisten AI hanya memberi rekomendasi; keputusan akhir tetap oleh koordinator/admin.', target: null },
  { id: 'pengaturan', category: 'administrasi', icon: 'settings', title: 'Pengaturan Sistem', summary: 'Mengatur identitas aplikasi dan parameter operasional.', steps: ['Buka Pengaturan Sistem.', 'Ubah nama aplikasi/parameter yang diperlukan.', 'Simpan perubahan agar diterapkan ke seluruh layar.'], tip: 'Perubahan pengaturan berdampak ke semua pengguna.', target: 'pengaturan' },
  { id: 'akun', category: 'administrasi', icon: 'person', title: 'Pengaturan Akun', summary: 'Mengelola profil dan keamanan akun Anda sendiri.', steps: ['Buka Pengaturan Akun dari menu profil.', 'Perbarui profil atau kata sandi.', 'Simpan perubahan.'], tip: 'Gunakan kata sandi yang kuat dan jangan dibagikan.', target: 'akun' },
]

const roleGuides = [
  { role: 'Admin', icon: 'admin_panel_settings', description: 'Mengelola master data, pengguna, pengaturan, dan audit.', access: ['Semua data master', 'Pengguna & peran', 'Pengaturan sistem', 'Audit log'] },
  { role: 'Koordinator Posko', icon: 'person_check', description: 'Mengelola operasional posko, stok, dan relawan.', access: ['Posko', 'Stok logistik', 'Relawan', 'Laporan operasional'] },
  { role: 'Relawan', icon: 'volunteer_activism', description: 'Melaporkan kondisi lapangan dan pembaruan tugas.', access: ['Tugas assigned', 'Update stok/laporan', 'Profil akun'] },
]

const faqs = [
  { q: 'Kenapa data tidak bisa dihapus?', a: 'Beberapa data dikunci saat masih dipakai oleh proses aktif (mis. posko/relawan yang sedang bertugas) untuk menjaga integritas data.' },
  { q: 'Apa bedanya Pengaturan Sistem dan Pengaturan Akun?', a: 'Pengaturan Sistem berdampak ke seluruh aplikasi. Pengaturan Akun hanya berlaku untuk akun Anda sendiri.' },
  { q: 'Bagaimana cara melihat siapa yang mengubah data?', a: 'Buka menu Audit Log Sistem dan gunakan filter modul/aksi/pencarian.' },
  { q: 'Apakah keputusan AI langsung dieksekusi?', a: 'Tidak. Asisten AI hanya memberikan rekomendasi. Keputusan akhir tetap dilakukan oleh koordinator/admin.' },
]

const glossary = [
  { term: 'Ambang minimum', definition: 'Batas stok minimum sebelum item ditandai perlu perhatian/kritis.' },
  { term: 'Mutasi stok', definition: 'Catatan perubahan stok (masuk/keluar/penyesuaian).' },
  { term: 'Audit log', definition: 'Jejak aktivitas perubahan data di sistem.' },
  { term: 'Human-in-the-loop', definition: 'Keputusan penting tetap memerlukan persetujuan manusia.' },
]

const categories = [
  { id: 'semua', label: 'Semua' },
  { id: 'operasional', label: 'Operasional' },
  { id: 'administrasi', label: 'Administrasi' },
]

export default function PanduanAdminPage({ onNavigate, notify, onOpenAssistant }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('semua')
  const [openModule, setOpenModule] = useState('ringkasan')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase()
    return modules.filter((m) => {
      const matchCategory = category === 'semua' || m.category === category
      const matchQuery = !q || [m.title, m.summary, ...m.steps, m.tip].join(' ').toLowerCase().includes(q)
      return matchCategory && matchQuery
    })
  }, [query, category])

  const handleOpen = (target) => {
    if (!target) return
    onNavigate(target)
  }

  return (
    <div className="guide-page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Panduan Admin</h1>
          <p className="page-subtitle">Panduan singkat penggunaan fitur admin Posko Cerdas.</p>
        </div>
      </div>

      <section className="panel guide-hero">
        <div>
          <span className="guide-eyebrow"><Icon name="menu_book" size={14} /> Pusat Bantuan</span>
          <h2 className="guide-hero-title">Kelola operasional posko dengan alur yang jelas</h2>
          <p className="guide-hero-text">Gunakan panduan ini untuk memahami alur kerja admin: pantau ringkasan, kelola data master, atur akses pengguna, lalu tinjau audit log.</p>
          <div className="guide-hero-chips">
            <span className="guide-chip"><Icon name="bolt" size={14} />Aksi cepat</span>
            <span className="guide-chip"><Icon name="shield" size={14} />Kontrol akses</span>
            <span className="guide-chip"><Icon name="smart_toy" size={14} />Asisten AI</span>
          </div>
        </div>
        <div className="guide-hero-art" aria-hidden="true">
          <span className="guide-hero-icon"><Icon name="support_agent" size={40} /></span>
          <p className="guide-hero-art-label">Panduan Admin</p>
          <span className="guide-hero-art-line" />
          <span className="guide-hero-art-line is-short" />
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-head">
          <div>
            <h2 className="guide-section-title">Mulai cepat</h2>
            <p className="guide-section-desc">Alur kerja yang disarankan untuk admin.</p>
          </div>
        </div>
        <div className="guide-steps">
          {quickSteps.map((step) => (
            <button key={step.id} type="button" className="guide-step" onClick={() => handleOpen(step.target)}>
              <div className="guide-step-top">
                <span className="guide-step-icon"><Icon name={step.icon} size={20} /></span>
                <span className="guide-step-number">{step.number}</span>
              </div>
              <p className="guide-step-title">{step.title}</p>
              <p className="guide-step-desc">{step.description}</p>
              <span className="guide-step-link">Buka <Icon name="arrow_forward" size={14} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="panel guide-toolbar">
        <label className="field guide-search">
          <span className="field-label">Cari panduan</span>
          <span className="input-icon">
            <Icon name="search" size={18} weight={460} />
            <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari modul atau topik..." />
          </span>
        </label>
        <div className="guide-categories">
          {categories.map((c) => (
            <button key={c.id} type="button" className={`guide-category ${category === c.id ? 'is-active' : ''}`} onClick={() => setCategory(c.id)}>{c.label}</button>
          ))}
        </div>
      </section>

      <section className="guide-modules">
        {filteredModules.map((m) => {
          const open = openModule === m.id
          return (
            <article key={m.id} className={`panel guide-module ${open ? 'is-open' : ''}`}>
              <button type="button" className="guide-module-head" onClick={() => setOpenModule(open ? '' : m.id)} aria-expanded={open}>
                <span className="guide-module-icon"><Icon name={m.icon} size={20} /></span>
                <span className="guide-module-heading">
                  <span className="guide-module-title">{m.title}</span>
                  <span className="guide-module-summary">{m.summary}</span>
                </span>
                <span className="guide-module-tag">{m.category}</span>
                <Icon name="expand_more" size={20} className={`guide-module-chevron ${open ? 'is-open' : ''}`} />
              </button>
              {open && (
                <div className="guide-module-body">
                  <ol className="guide-step-list">
                    {m.steps.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                  <p className="guide-tip"><Icon name="lightbulb" size={16} /><span>{m.tip}</span></p>
                  {m.target ? (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleOpen(m.target)}>
                      <Icon name="arrow_forward" size={16} />Buka modul
                    </button>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={onOpenAssistant}>
                      <Icon name="smart_toy" size={16} />Buka Asisten AI
                    </button>
                  )}
                </div>
              )}
            </article>
          )
        })}
        {filteredModules.length === 0 && (
          <div className="panel guide-empty"><Icon name="search_off" size={24} /><p>Tidak ada panduan yang cocok.</p></div>
        )}
      </section>

      <div className="guide-lower-grid">
        <section className="panel guide-roles">
          <div className="panel-head">
            <h2 className="panel-title">Peran & akses</h2>
            <span className="guide-panel-meta">Ringkasan</span>
          </div>
          <div className="guide-role-list">
            {roleGuides.map((r) => (
              <div key={r.role} className="guide-role">
                <span className="guide-role-icon"><Icon name={r.icon} size={18} /></span>
                <div className="guide-role-content">
                  <div className="guide-role-heading"><p className="guide-role-title">{r.role}</p><span className="guide-role-badge">Peran</span></div>
                  <p className="guide-role-desc">{r.description}</p>
                  <div className="guide-role-access">{r.access.map((a) => <span key={a}>{a}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel guide-faq">
          <div className="panel-head">
            <h2 className="panel-title">FAQ</h2>
            <span className="guide-panel-meta">Pertanyaan umum</span>
          </div>
          <div className="guide-faq-list">
            {faqs.map((f, i) => {
              const open = openFaq === i
              return (
                <div key={f.q} className={`guide-faq-item ${open ? 'is-open' : ''}`}>
                  <button type="button" className="guide-faq-question" onClick={() => setOpenFaq(open ? -1 : i)}>
                    <span>{f.q}</span>
                    <Icon name={open ? 'expand_less' : 'expand_more'} size={18} />
                  </button>
                  {open && <p className="guide-faq-answer">{f.a}</p>}
                </div>
              )
            })}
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
        <span className="guide-help-icon"><Icon name="support_agent" size={26} weight={480} /></span>
        <div className="guide-help-copy">
          <h2 className="guide-help-title">Masih membutuhkan bantuan?</h2>
          <p className="guide-help-text">Tanyakan pada Asisten AI Posko Cerdas atau periksa jejak aktivitas terbaru jika ada perubahan yang belum Anda kenali.</p>
        </div>
        <div className="guide-help-actions">
          <button type="button" className="btn btn-outline" onClick={onOpenAssistant}>
            <Icon name="smart_toy" size={18} weight={500} />Tanya Asisten AI
          </button>
          <button type="button" className="btn btn-primary" onClick={() => handleOpen('audit')}>
            <Icon name="history" size={18} weight={480} />Cek aktivitas terbaru
          </button>
        </div>
      </section>
    </div>
  )
}
