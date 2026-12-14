import { useMemo, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import {
  colorThemes,
  defaultSettings,
  iconOptions,
  iconSlots,
  themeById,
} from '../settings.js'

const clone = (value) => JSON.parse(JSON.stringify(value))

function Card({ icon, tone = 'blue', title, desc, children }) {
  return (
    <section className="settings-card">
      <header className="settings-card-head">
        <span className={`settings-card-icon tone-${tone}`}>
          <Icon name={icon} size={20} filled weight={500} />
        </span>
        <div>
          <h2 className="settings-card-title">{title}</h2>
          <p className="settings-card-desc">{desc}</p>
        </div>
      </header>
      <div className="settings-card-body">{children}</div>
    </section>
  )
}

function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

function Switch({ checked, onChange, title, desc, icon }) {
  return (
    <div className="switch-row">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        className={`switch ${checked ? 'is-on' : ''}`}
        onClick={() => onChange(!checked)}
      />
      <div className="switch-body">
        <p className="switch-title">
          {icon && <Icon name={icon} size={17} weight={480} />}
          {title}
        </p>
        <p className="switch-desc">{desc}</p>
      </div>
    </div>
  )
}

export default function SettingsPage({ settings, onSave, onReset, notify }) {
  const [draft, setDraft] = useState(() => clone(settings))
  const [activeSlot, setActiveSlot] = useState('darurat')
  const fileRef = useRef(null)

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(settings),
    [draft, settings],
  )

  const theme = themeById(draft.identity.colorTheme)
  const mainIcon = draft.identity.icons.utama
  const activeIcon = draft.identity.icons[activeSlot]
  const activeSlotLabel =
    iconSlots.find((slot) => slot.id === activeSlot)?.label ?? 'Ikon'
  const webhookConnected =
    draft.integration.telegram && draft.integration.webhookUrl.trim().length > 0

  const patch = (section, key, value) =>
    setDraft((current) => ({
      ...current,
      [section]: { ...current[section], [key]: value },
    }))

  const patchIcon = (slotId, value) =>
    setDraft((current) => ({
      ...current,
      identity: {
        ...current.identity,
        icons: { ...current.identity.icons, [slotId]: value },
      },
    }))

  const patchNumber = (section, key, min, max) => (event) => {
    const parsed = Number(event.target.value)
    const value = Number.isFinite(parsed)
      ? Math.min(max, Math.max(min, Math.round(parsed)))
      : min
    patch(section, key, value)
  }

  const handleUpload = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.includes('png')) {
      notify('Format ikon harus PNG')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      patchIcon(activeSlot, { ...activeIcon, image: String(reader.result) })
      notify(`Ikon ${activeSlotLabel} diperbarui dari ${file.name}`)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    onSave(clone(draft))
  }

  const handleReset = () => {
    const next = clone(defaultSettings)
    setDraft(next)
    onReset(next)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Pengaturan Sistem & Identitas Global</h1>
          <p className="page-subtitle">
            Identitas, ikon, dan parameter sistem dapat diubah secara dinamis. Perubahan
            langsung tercermin pada pratinjau, lalu diterapkan ke seluruh layar setelah disimpan.
          </p>
        </div>
        <div className="page-actions">
          {dirty && <span className="pill pill-warning">Perubahan belum disimpan</span>}
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            <Icon name="restart_alt" size={19} weight={480} />
            Reset Default
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
            disabled={!dirty}
          >
            <Icon name="save" size={19} weight={520} />
            Simpan & Terapkan Ke Semua Layar
          </button>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-col">
          <Card
            icon="palette"
            title="Bagian A · Identitas & Ikon Dinamis"
            desc="Ubah nama aplikasi, subjudul, dan identitas posko global yang tampil di seluruh layar."
          >
            <div className="settings-fields">
              <Field label="Nama Aplikasi" hint="Tampil pada header web dan header mobile.">
                <input
                  className="input"
                  type="text"
                  value={draft.identity.appName}
                  onChange={(event) => patch('identity', 'appName', event.target.value)}
                  placeholder="Posko Cerdas"
                />
              </Field>
              <Field label="Subjudul Aplikasi">
                <input
                  className="input"
                  type="text"
                  value={draft.identity.tagline}
                  onChange={(event) => patch('identity', 'tagline', event.target.value)}
                  placeholder="Sistem Koordinasi Bantuan"
                />
              </Field>
              <Field label="Posko Cadangan" hint="Label posko siaga pada penanda peta.">
                <input
                  className="input"
                  type="text"
                  value={draft.identity.reservePosko}
                  onChange={(event) => patch('identity', 'reservePosko', event.target.value)}
                  placeholder="Posko Cadangan"
                />
              </Field>
              <Field label="Tema Warna Aktif">
                <input
                  className="input input-static"
                  type="text"
                  value={`${theme.label} · ${theme.accent}`}
                  readOnly
                />
              </Field>
            </div>

            <p className="settings-label">Identitas Posko Global</p>
            <p className="field-hint settings-hint">
              Mengubah ikon ini akan memperbarui ikon pada header peta situasi, antrian
              laporan, dan kartu posko di seluruh layar.
            </p>

            <div className="icon-slots">
              {iconSlots.map((slot) => {
                const value = draft.identity.icons[slot.id]
                const isActive = activeSlot === slot.id
                return (
                  <button
                    key={slot.id}
                    type="button"
                    className={`icon-slot ${isActive ? 'is-selected' : ''}`}
                    onClick={() => setActiveSlot(slot.id)}
                    aria-pressed={isActive}
                  >
                    <span className="icon-slot-visual">
                      {value.image ? (
                        <img className="icon-slot-img" src={value.image} alt="" />
                      ) : (
                        <Icon name={value.icon} size={24} weight={480} />
                      )}
                    </span>
                    <span className="icon-slot-label">{slot.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="icon-picker">
              <div className="icon-picker-head">
                <p className="icon-picker-title">
                  Pilih ikon untuk <strong>{activeSlotLabel}</strong>
                </p>
                <div className="icon-picker-actions">
                  {activeIcon.image && (
                    <button
                      type="button"
                      className="link"
                      onClick={() => patchIcon(activeSlot, { ...activeIcon, image: '' })}
                    >
                      <Icon name="undo" size={16} />
                      Ikon bawaan
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => fileRef.current?.click()}
                  >
                    <Icon name="upload" size={17} weight={500} />
                    Unggah Ikon (PNG)
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/png"
                    className="sr-only"
                    onChange={handleUpload}
                  />
                </div>
              </div>
              <div className="icon-options">
                {iconOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    title={option}
                    aria-label={option}
                    className={`icon-option ${activeIcon.icon === option ? 'is-active' : ''}`}
                    onClick={() => patchIcon(activeSlot, { ...activeIcon, icon: option, image: '' })}
                  >
                    <Icon name={option} size={21} weight={470} />
                  </button>
                ))}
              </div>
            </div>

            <p className="settings-label">Pemilih Warna Utama</p>
            <div className="swatches">
              {colorThemes.map((option) => {
                const isActive = draft.identity.colorTheme === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`swatch ${isActive ? 'is-active' : ''}`}
                    onClick={() => patch('identity', 'colorTheme', option.id)}
                    aria-pressed={isActive}
                  >
                    <span className="swatch-dot" style={{ background: option.accent }} />
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          <Card
            icon="lock"
            tone="green"
            title="Bagian C · Integrasi & Keamanan"
            desc="Konfigurasi saluran pelaporan eksternal dan webhook sistem."
          >
            <Switch
              checked={draft.integration.telegram}
              onChange={(value) => patch('integration', 'telegram', value)}
              title="Aktivasi Bot Telegram (Simulasi)"
              desc="Izinkan agen menerima laporan dari saluran Telegram terverifikasi."
              icon="send"
            />

            <div className="settings-fields settings-fields-single">
              <Field
                label="URL Webhook"
                hint="Titik akhir penerima payload laporan dari bot Telegram."
              >
                <input
                  className="input"
                  type="url"
                  value={draft.integration.webhookUrl}
                  onChange={(event) => patch('integration', 'webhookUrl', event.target.value)}
                  placeholder="https://api.poskocerdas.id/v1/webhooks/telegram-sim"
                />
              </Field>
            </div>

            <div className="webhook-row">
              <span className={`status-dot ${webhookConnected ? 'is-on' : ''}`} />
              <span className="webhook-status">
                {webhookConnected ? 'Terhubung' : 'Tidak terhubung'}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  notify(
                    webhookConnected
                      ? 'Uji koneksi webhook berhasil (simulasi)'
                      : 'Lengkapi URL webhook lalu aktifkan bot Telegram',
                  )
                }
              >
                <Icon name="wifi_tethering" size={17} weight={480} />
                Uji Koneksi
              </button>
            </div>
          </Card>
        </div>

        <div className="settings-col">
          <Card
            icon="smart_toy"
            tone="amber"
            title="Bagian B · Parameter Agen AI & Anggaran"
            desc="Kendalikan batas otonomi agen AI untuk menjaga keamanan transaksi."
          >
            <div className="settings-fields">
              <Field
                label="Ambang Keyakinan AI"
                hint="Di bawah nilai ini wajib konfirmasi manusia (Human-in-the-loop)."
              >
                <div className="range-row">
                  <input
                    className="range"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={draft.ai.confidence}
                    onChange={(event) => patch('ai', 'confidence', Number(event.target.value))}
                    aria-label="Ambang keyakinan AI"
                  />
                  <span className={`range-value ${draft.ai.confidence < 50 ? 'is-low' : ''}`}>
                    {draft.ai.confidence}
                  </span>
                </div>
              </Field>
              <Field label="Batas Maksimal Langkah Agen per Laporan">
                <input
                  className="input"
                  type="number"
                  min="1"
                  max="50"
                  value={draft.ai.maxSteps}
                  onChange={patchNumber('ai', 'maxSteps', 1, 50)}
                />
              </Field>
            </div>

            <p className="settings-label">Parameter Anggaran Otonomi</p>
            <div className="mode-grid">
              <button
                type="button"
                className={`mode-card ${draft.ai.mode === 'penuh' ? 'is-active' : ''}`}
                onClick={() => patch('ai', 'mode', 'penuh')}
                aria-pressed={draft.ai.mode === 'penuh'}
              >
                <p className="mode-title">Level 1 · Otonom Penuh</p>
                <p className="mode-sub">Agen mengeksekusi tanpa persetujuan manual.</p>
              </button>
              <button
                type="button"
                className={`mode-card ${draft.ai.mode === 'semi' ? 'is-active' : ''}`}
                onClick={() => patch('ai', 'mode', 'semi')}
                aria-pressed={draft.ai.mode === 'semi'}
              >
                <p className="mode-title">Level 2 · Semi-Otonom</p>
                <p className="mode-sub">Setiap keputusan butuh verifikasi koordinator.</p>
              </button>
            </div>

            <div className="budget-grid">
              <div className={`budget-box ${draft.ai.mode === 'penuh' ? 'is-active' : ''}`}>
                <p className="budget-label">Level 1 (Otonom Penuh)</p>
                <p className="budget-value">
                  Maksimal {draft.ai.budgetLevel1} unit · Radius {draft.ai.radiusLevel1} km
                </p>
                <div className="budget-inputs">
                  <label className="mini-field">
                    <span>Unit</span>
                    <input
                      className="input input-sm"
                      type="number"
                      min="1"
                      max="999"
                      value={draft.ai.budgetLevel1}
                      onChange={patchNumber('ai', 'budgetLevel1', 1, 999)}
                    />
                  </label>
                  <label className="mini-field">
                    <span>Radius (km)</span>
                    <input
                      className="input input-sm"
                      type="number"
                      min="1"
                      max="99"
                      value={draft.ai.radiusLevel1}
                      onChange={patchNumber('ai', 'radiusLevel1', 1, 99)}
                    />
                  </label>
                </div>
              </div>
              <div className={`budget-box ${draft.ai.mode === 'semi' ? 'is-active' : ''}`}>
                <p className="budget-label">Level 2 (Semi-Otonom)</p>
                <p className="budget-value">
                  Maksimal {draft.ai.budgetLevel2} unit · Radius {draft.ai.radiusLevel2} km
                </p>
                <div className="budget-inputs">
                  <label className="mini-field">
                    <span>Unit</span>
                    <input
                      className="input input-sm"
                      type="number"
                      min="1"
                      max="999"
                      value={draft.ai.budgetLevel2}
                      onChange={patchNumber('ai', 'budgetLevel2', 1, 999)}
                    />
                  </label>
                  <label className="mini-field">
                    <span>Radius (km)</span>
                    <input
                      className="input input-sm"
                      type="number"
                      min="1"
                      max="99"
                      value={draft.ai.radiusLevel2}
                      onChange={patchNumber('ai', 'radiusLevel2', 1, 99)}
                    />
                  </label>
                </div>
              </div>
            </div>

            <Switch
              checked={draft.ai.allowClassC}
              onChange={(value) => patch('ai', 'allowClassC', value)}
              title="Aktivasi Anggaran Otonomi Kelas C"
              desc="Izinkan agen memproses pengaduan dan donasi skala kecil secara otomatis."
              icon="bolt"
            />
          </Card>

          <Card
            icon="visibility"
            tone="indigo"
            title="Pratinjau Langsung"
            desc="Simulasi tampilan header dan penanda peta dengan pengaturan saat ini."
          >
            <div className="preview-stack">
              <div className="preview-web">
                <div className="preview-web-top">
                  <span className="preview-brand-mark" style={{ background: theme.accent }}>
                    {mainIcon.image ? (
                      <img className="icon-slot-img" src={mainIcon.image} alt="" />
                    ) : (
                      <Icon name={mainIcon.icon} size={19} weight={520} />
                    )}
                  </span>
                  <div className="preview-brand-text">
                    <p className="preview-brand-name">{draft.identity.appName || 'Nama Aplikasi'}</p>
                    <p className="preview-brand-tag">
                      {draft.identity.tagline || 'Subjudul aplikasi'}
                    </p>
                  </div>
                  <span className="preview-live">Real-Time</span>
                </div>
                <div className="preview-nav">
                  <span className="is-active" style={{ borderColor: theme.accent }}>
                    Beranda
                  </span>
                  <span>Antrian</span>
                  <span>Peta Situasi</span>
                </div>
              </div>

              <div className="preview-mobile">
                <div className="preview-mobile-top">
                  <Icon name="menu" size={18} weight={480} />
                  <span className="preview-mobile-brand">
                    {draft.identity.appName || 'Nama Aplikasi'}
                  </span>
                  <Icon name="notifications" size={18} weight={460} />
                </div>
                <div className="preview-mobile-body">
                  <span
                    className="preview-mobile-tab is-active"
                    style={{ background: theme.accent }}
                  >
                    Beranda
                  </span>
                  <span className="preview-mobile-tab">Antrian</span>
                  <span className="preview-mobile-tab">Peta</span>
                </div>
              </div>

              <div className="preview-map">
                <span className="preview-pin" style={{ background: theme.accent }}>
                  {mainIcon.image ? (
                    <img className="icon-slot-img" src={mainIcon.image} alt="" />
                  ) : (
                    <Icon name={mainIcon.icon} size={18} weight={520} />
                  )}
                </span>
                <div className="preview-map-body">
                  <p className="preview-map-title">
                    {draft.identity.appName || 'Nama Aplikasi'} · Sektor A
                  </p>
                  <p className="preview-map-sub">{draft.identity.reservePosko || 'Posko'}</p>
                </div>
                <span className="pill pill-success">Online</span>
              </div>

              <p className="preview-note">
                <Icon name="info" size={16} weight={420} />
                Pratinjau mengikuti perubahan sebelum disimpan.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
