import Icon from './Icon.jsx'

const highlights = [
  {
    icon: 'hub',
    title: 'Kolaborasi Human-AI Terkendali',
    desc: 'Agen AI memetakan prioritas lapangan, sementara persetujuan krusial tetap berada di tangan koordinator.',
  },
  {
    icon: 'storefront',
    title: 'Pemberdayaan UMKM Lokal',
    desc: 'Pengadaan kebutuhan posko terhubung langsung dengan pelaku usaha setempat untuk memulihkan ekonomi warga.',
  },
  {
    icon: 'verified_user',
    title: 'Transparansi Dana & Jejak Audit',
    desc: 'Setiap alokasi anggaran dan penyaluran bantuan tercatat secara real-time dengan akuntabilitas penuh.',
  },
]

export default function AuthAside({ brandName = 'Posko Cerdas' }) {
  return (
    <aside className="login-aside">
      <div className="login-brand">
        <span className="login-brand-mark">
          <Icon name="warehouse" size={28} weight={500} />
        </span>
        <div>
          <p className="login-brand-name">{brandName}</p>
          <p className="login-brand-tag">Sistem Koordinasi Bantuan Bencana</p>
        </div>
      </div>

      <p className="login-lead">
        Platform kolaborasi Human-AI untuk mempercepat distribusi logistik darurat dan memberdayakan
        UMKM lokal secara transparan dan terukur.
      </p>

      <ul className="login-highlights">
        {highlights.map((item, index) => (
          <li
            key={item.title}
            className="login-highlight"
            style={{ '--stagger-delay': `${140 + index * 100}ms` }}
          >
            <span className="login-highlight-icon">
              <Icon name={item.icon} size={20} weight={460} />
            </span>
            <div>
              <p className="login-highlight-title">{item.title}</p>
              <p className="login-highlight-desc">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="login-aside-foot">
        <span>Akses Terenkripsi • Standar Darurat Nasional</span>
        <Icon name="lock" size={18} weight={460} />
      </div>
    </aside>
  )
}
