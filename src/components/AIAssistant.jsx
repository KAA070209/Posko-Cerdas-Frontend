import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon.jsx'
import { peringatanStok, poskoManajemenRows, relawanManajemenRows, pemasokKatalogRows } from '../data.js'

const quickPrompts = [
  { id: 'ringkas', icon: 'summarize', label: 'Ringkas situasi hari ini' },
  { id: 'stok', icon: 'inventory_2', label: 'Stok apa yang kritis?' },
  { id: 'posko', icon: 'home', label: 'Posko mana paling penuh?' },
  { id: 'pemasok', icon: 'storefront', label: 'Rekomendasikan pemasok terdekat' },
]

function buildReply(text, settings) {
  const q = text.toLowerCase()
  const confidence = settings?.ai?.confidence ?? 70
  const maxSteps = settings?.ai?.maxSteps ?? 12
  const header = { confidence, maxSteps }

  if (q.includes('stok') || q.includes('kritis') || q.includes('air') || q.includes('selimut')) {
    const items = peringatanStok.map((p) => `- ${p.nama}: ${p.detail} (${p.level})`).join('\n')
    return {
      ...header,
      type: 'recommendation',
      title: 'Prioritas stok yang perlu ditindaklanjuti',
      body: `Berdasarkan ambang minimum saat ini, berikut item prioritas:\n${items}\n\nRekomendasi: ajukan pengadaan untuk item berstatus Kritis terlebih dahulu, lalu konfirmasi ke koordinator posko sebelum membuat PO.`,
      actions: [
        { label: 'Buka Stok Logistik', navigate: 'stok' },
        { label: 'Lihat Pemasok UMKM', navigate: 'pemasok' },
      ],
    }
  }

  if (q.includes('posko') || q.includes('penuh') || q.includes('kapasitas')) {
    const ranked = [...poskoManajemenRows]
      .map((p) => ({ ...p, pct: Math.round((p.terisi / p.kapasitas) * 100) }))
      .sort((a, b) => b.pct - a.pct)
    const top = ranked[0]
    const lines = ranked.slice(0, 3).map((p) => `- ${p.nama}: ${p.pct}% terisi (${p.terisi}/${p.kapasitas})`).join('\n')
    return {
      ...header,
      type: 'recommendation',
      title: 'Pantauan kapasitas posko',
      body: `Posko dengan okupansi tertinggi saat ini:\n${lines}\n\nRekomendasi: siapkan rencana limpahan pengungsi dari ${top.nama} ke posko berstatus Siaga/cadangan bila okupansi melewati 85%. Keputusan pemindahan tetap oleh koordinator.`,
      actions: [{ label: 'Buka Manajemen Posko', navigate: 'posko' }],
    }
  }

  if (q.includes('pemasok') || q.includes('umkm') || q.includes('supplier') || q.includes('rekomendasi')) {
    const aktif = pemasokKatalogRows.filter((p) => p.status === 'Aktif').slice(0, 3)
    const lines = aktif.map((p) => `- ${p.nama} (${p.kategori}) — ${p.jenis}, ${p.harga}, jarak ${p.jarak}`).join('\n')
    return {
      ...header,
      type: 'recommendation',
      title: 'Rekomendasi pemasok UMKM aktif',
      body: `Pemasok aktif yang bisa diprioritaskan:\n${lines}\n\nCatatan: ini rekomendasi pencocokan awal. Harga/kapasitas perlu dikonfirmasi dan PO wajib disetujui koordinator.`,
      actions: [{ label: 'Buka Katalog Pemasok', navigate: 'pemasok' }],
    }
  }

  if (q.includes('relawan') || q.includes('petugas')) {
    const bertugas = relawanManajemenRows.filter((r) => r.status === 'Bertugas').length
    const tersedia = relawanManajemenRows.filter((r) => r.status === 'Tersedia').length
    const siaga = relawanManajemenRows.filter((r) => r.status === 'Siaga').length
    return {
      ...header,
      type: 'summary',
      title: 'Ringkasan ketersediaan relawan',
      body: `Status relawan saat ini: ${bertugas} bertugas, ${tersedia} tersedia, ${siaga} siaga (total ${relawanManajemenRows.length} pada daftar aktif).\n\nRekomendasi: pertahankan minimal 1 relawan siaga per posko aktif untuk respons cepat.`,
      actions: [{ label: 'Buka Manajemen Relawan', navigate: 'relawan' }],
    }
  }

  // default ringkasan
  const aktifPosko = poskoManajemenRows.filter((p) => p.status === 'Aktif').length
  const kritis = peringatanStok.filter((p) => p.level === 'Kritis').length
  const pemasokAktif = pemasokKatalogRows.filter((p) => p.status === 'Aktif').length
  return {
    ...header,
    type: 'summary',
    title: 'Ringkasan situasi operasional',
    body: `Ringkasan cepat:\n- Posko aktif: ${aktifPosko} dari ${poskoManajemenRows.length} posko terdaftar\n- Peringatan stok kritis/penting: ${peringatanStok.length} item (${kritis} kritis)\n- Pemasok UMKM aktif: ${pemasokAktif} mitra\n- Relawan tercatat: ${relawanManajemenRows.length} orang\n\nRekomendasi prioritas: cek stok kritis terlebih dahulu, lalu pastikan kapasitas posko dengan okupansi tinggi. Semua tindakan pengadaan tetap menunggu persetujuan koordinator.`,
    actions: [
      { label: 'Lihat Stok', navigate: 'stok' },
      { label: 'Lihat Posko', navigate: 'posko' },
    ],
  }
}

function Message({ msg, onNavigate }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`ai-msg ${isUser ? 'is-user' : 'is-assistant'}`}>
      {!isUser && (
        <span className="ai-msg-avatar">
          <Icon name="smart_toy" size={18} weight={500} />
        </span>
      )}
      <div className="ai-msg-bubble">
        {msg.title && <p className="ai-msg-title">{msg.title}</p>}
        <p className="ai-msg-text">{msg.text}</p>
        {msg.meta && (
          <div className="ai-msg-meta">
            <span className="ai-meta-chip"><Icon name="verified" size={13} />Keyakinan {msg.meta.confidence}%</span>
            <span className="ai-meta-chip"><Icon name="footprint" size={13} />Batas {msg.meta.maxSteps} langkah</span>
          </div>
        )}
        {msg.actions?.length > 0 && (
          <div className="ai-msg-actions">
            {msg.actions.map((a) => (
              <button key={a.label} type="button" className="ai-action-btn" onClick={() => onNavigate(a.navigate)}>
                <Icon name="arrow_forward" size={14} />
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function AIAssistant({ open, onClose, settings, user, onNavigate, notify }) {
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'assistant',
      title: 'Halo, saya Asisten AI Posko Cerdas',
      text: 'Saya bisa membantu merangkum situasi, menyorot stok kritis, kapasitas posko, dan rekomendasi pemasok UMKM. Saya hanya memberi rekomendasi — keputusan akhir tetap di tangan koordinator/admin.',
      meta: { confidence: settings?.ai?.confidence ?? 70, maxSteps: settings?.ai?.maxSteps ?? 12 },
      actions: [],
    },
  ])
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    // don't lock body on desktop drawer; only lock on small screens via css behavior not needed
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const t = setTimeout(() => inputRef.current?.focus(), 80)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); clearTimeout(t) }
  }, [open, onClose])

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  const confidence = settings?.ai?.confidence ?? 70

  const send = (text) => {
    const value = (text ?? input).trim()
    if (!value || typing) return
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: value }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      const reply = buildReply(value, settings)
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          title: reply.title,
          text: reply.body,
          meta: { confidence: reply.confidence, maxSteps: reply.maxSteps },
          actions: reply.actions || [],
        },
      ])
      setTyping(false)
    }, 650)
  }

  const handleNavigate = (id) => {
    onNavigate?.(id)
    notify?.('Membuka modul yang direkomendasikan')
  }

  const reset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        title: 'Percakapan direset',
        text: 'Silakan tanya kebutuhan operasional posko. Saya akan memberi rekomendasi berdasarkan data yang tersedia.',
        meta: { confidence: settings?.ai?.confidence ?? 70, maxSteps: settings?.ai?.maxSteps ?? 12 },
        actions: [],
      },
    ])
    setInput('')
  }

  if (!open) return null

  return createPortal(
    <div className="ai-drawer-wrap" aria-hidden={!open}>
      <button type="button" className="ai-drawer-scrim" aria-label="Tutup asisten AI" onClick={onClose} />
      <aside className="ai-drawer" role="dialog" aria-modal="true" aria-label="Asisten AI Posko Cerdas">
        <header className="ai-drawer-head">
          <div className="ai-drawer-head-main">
            <span className="ai-drawer-icon">
              <Icon name="smart_toy" size={22} filled weight={500} />
            </span>
            <div>
              <p className="ai-drawer-title">Asisten AI Posko Cerdas</p>
              <p className="ai-drawer-sub">
                <span className="ai-online-dot" /> Mode rekomendasi • Human-in-the-loop
              </p>
            </div>
          </div>
          <div className="ai-drawer-head-actions">
            <button type="button" className="icon-btn" aria-label="Reset percakapan" title="Reset percakapan" onClick={reset}>
              <Icon name="refresh" size={19} />
            </button>
            <button type="button" className="icon-btn" aria-label="Tutup" title="Tutup" onClick={onClose}>
              <Icon name="close" size={20} />
            </button>
          </div>
        </header>

        <div className="ai-context-bar">
          <span className="ai-context-chip"><Icon name="person" size={14} />{user?.name || 'Pengguna'}</span>
          <span className="ai-context-chip"><Icon name="verified" size={14} />Ambang keyakinan {confidence}%</span>
          <span className="ai-context-chip is-muted"><Icon name="shield" size={14} />Keputusan akhir: Koordinator</span>
        </div>

        <div className="ai-messages" ref={listRef}>
          {messages.map((msg) => (
            <Message key={msg.id} msg={msg} onNavigate={handleNavigate} />
          ))}
          {typing && (
            <div className="ai-msg is-assistant">
              <span className="ai-msg-avatar"><Icon name="smart_toy" size={18} weight={500} /></span>
              <div className="ai-msg-bubble ai-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        <div className="ai-quick">
          {quickPrompts.map((p) => (
            <button key={p.id} type="button" className="ai-quick-btn" onClick={() => send(p.label)}>
              <Icon name={p.icon} size={15} />
              {p.label}
            </button>
          ))}
        </div>

        <form className="ai-compose" onSubmit={(e) => { e.preventDefault(); send() }}>
          <input
            ref={inputRef}
            className="ai-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanya situasi posko, stok, atau pemasok..."
            aria-label="Pesan ke asisten AI"
          />
          <button type="submit" className="ai-send" disabled={!input.trim() || typing} aria-label="Kirim">
            <Icon name="send" size={18} weight={500} />
          </button>
        </form>
        <p className="ai-disclaimer">Asisten AI memberi rekomendasi berdasarkan data sistem. Verifikasi sebelum tindakan nyata.</p>
      </aside>
    </div>,
    document.body,
  )
}
