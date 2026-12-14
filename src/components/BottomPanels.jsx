import { pemasokTerbaru, peringatanStok } from '../data.js'
import Icon from './Icon.jsx'
import StatusPill from './StatusPill.jsx'

export default function BottomPanels({ onAction }) {
  return (
    <div className="bottom-grid">
      <section className="panel">
        <header className="panel-head">
          <h2 className="panel-title">Pemasok UMKM Terbaru</h2>
          <button type="button" className="link" onClick={() => onAction('Membuka katalog UMKM')}>
            Kelola Katalog UMKM <Icon name="arrow_forward" size={17} />
          </button>
        </header>
        <ul className="mini-list">
          {pemasokTerbaru.map((item) => (
            <li key={item.nama} className="mini-item">
              <div>
                <p className="mini-name">{item.nama}</p>
                <p className="mini-detail">{item.detail}</p>
              </div>
              <StatusPill status={item.status} />
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <header className="panel-head">
          <h2 className="panel-title">Peringatan Ambang Stok Minimum</h2>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onAction('Menyinkronkan ambang stok minimum')}
          >
            Sesuaikan Stok
          </button>
        </header>
        <ul className="alert-list">
          {peringatanStok.map((item) => (
            <li key={item.nama} className="alert-item">
              <span className={`alert-icon tone-${item.tone}`}>
                <Icon name="warning" size={19} filled weight={500} />
              </span>
              <div className="alert-body">
                <p className="alert-name">{item.nama}</p>
                <p className={`alert-detail detail-${item.tone}`}>{item.detail}</p>
              </div>
              <span className={`pill pill-${item.tone}`}>{item.level}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
