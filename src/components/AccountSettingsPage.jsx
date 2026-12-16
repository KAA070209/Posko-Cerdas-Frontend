import { useMemo, useRef, useState } from 'react'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import { loadAccountSettings, saveAccountSettings } from '../accountSettings.js'

const emptyPassword = { current: '', next: '', confirm: '' }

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

function Field({ label, hint, error, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : hint && <span className="field-hint">{hint}</span>}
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

export default function AccountSettingsPage({ user, onSave, notify }) {
  const [draft, setDraft] = useState(() => ({
    name: user?.name ?? '',
    email: user?.email ?? '',
    username: user?.username ?? '',
    avatar: user?.avatar ?? '',
  }))
  const [errors, setErrors] = useState({})
  const [prefs, setPrefs] = useState(loadAccountSettings)
  const [password, setPassword] = useState(emptyPassword)
  const fileRef = useRef(null)

  const dirty = useMemo(
    () =>
      draft.name !== (user?.name ?? '') ||
      draft.email !== (user?.email ?? '') ||
      draft.username !== (user?.username ?? '') ||
      draft.avatar !== (user?.avatar ?? ''),
    [draft, user],
  )

  const patch = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const patchPref = (key, value) => {
    const next = { ...prefs, notifications: { ...prefs.notifications, [key]: value } }
    setPrefs(next)
    saveAccountSettings(next)
    notify('Preferensi notifikasi akun diperbarui')
  }

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      notify('Format foto harus berupa gambar')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      notify('Ukuran foto maksimal 2 MB')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      patch('avatar', String(reader.result))
      notify('Foto profil dipilih. Klik Simpan Perubahan untuk menerapkan.')
    }
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = () => {
    patch('avatar', '')
    notify('Foto profil dihapus. Klik Simpan Perubahan untuk menerapkan.')
  }

  const handleSaveProfile = () => {
    const nextErrors = {}
    if (!draft.name.trim()) nextErrors.name = 'Nama lengkap wajib diisi.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      nextErrors.email = 'Alamat email tidak valid.'
    }
    if (!draft.username.trim()) nextErrors.username = 'Username wajib diisi.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    onSave({
      ...user,
      name: draft.name.trim(),
      email: draft.email.trim(),
      username: draft.username.trim(),
      avatar: draft.avatar,
    })
  }

  const handlePassword = () => {
    if (!password.current || !password.next || !password.confirm) {
      notify('Lengkapi semua kolom kata sandi')
      return
    }
    if (password.next.length < 6) {
      notify('Kata sandi baru minimal 6 karakter')
      return
    }
    if (password.next !== password.confirm) {
      notify('Konfirmasi kata sandi tidak cocok')
      return
    }
    setPassword(emptyPassword)
    notify('Kata sandi diperbarui (simulasi)')
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Pengaturan Akun</h1>
          <p className="page-subtitle">
            Kelola profil, kata sandi, dan preferensi akun Anda. Pengaturan ini khusus untuk
            akun yang sedang masuk, berbeda dengan Pengaturan Sistem yang berlaku global.
          </p>
        </div>
        <div className="page-actions">
          {dirty && <span className="pill pill-warning">Perubahan belum disimpan</span>}
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveProfile}
            disabled={!dirty}
          >
            <Icon name="save" size={19} weight={520} />
            Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-col">
          <Card
            icon="badge"
            title="Profil Akun"
            desc="Identitas yang tampil pada sidebar, topbar, dan seluruh aktivitas akun."
          >
            <div className="account-photo-row">
              <Avatar className="account-photo-avatar" src={draft.avatar} />
              <div className="account-photo-info">
                <p className="account-identity-name">{draft.name || 'Tamu'}</p>
                <p className="account-identity-meta">
                  {user ? `${user.roleLabel} · ${user.scope}` : 'Belum masuk'}
                </p>
                <div className="account-photo-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => fileRef.current?.click()}
                  >
                    <Icon name="photo_camera" size={17} weight={480} />
                    Ganti Foto
                  </button>
                  {(draft.avatar || user?.avatar) && (
                    <button type="button" className="link" onClick={handleRemovePhoto}>
                      Hapus Foto
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handlePhotoUpload}
                    aria-label="Unggah foto profil"
                  />
                </div>
                <p className="field-hint">Gambar apa pun, maksimal 2 MB.</p>
              </div>
            </div>

            <div className="settings-fields">
              <Field label="Nama Lengkap" error={errors.name}>
                <input
                  className="input"
                  type="text"
                  value={draft.name}
                  onChange={(event) => patch('name', event.target.value)}
                  placeholder="Nama pengguna"
                />
              </Field>
              <Field label="Username" error={errors.username}>
                <input
                  className="input"
                  type="text"
                  value={draft.username}
                  onChange={(event) => patch('username', event.target.value)}
                  placeholder="username"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  className="input"
                  type="email"
                  value={draft.email}
                  onChange={(event) => patch('email', event.target.value)}
                  placeholder="nama@poskocerdas.id"
                />
              </Field>
              <Field label="ID Pengguna">
                <input className="input input-static" value={user?.id ?? '-'} readOnly />
              </Field>
              <Field label="Peran">
                <input className="input input-static" value={user?.roleLabel ?? '-'} readOnly />
              </Field>
              <Field label="Cakupan Akses">
                <input className="input input-static" value={user?.scope ?? '-'} readOnly />
              </Field>
            </div>
          </Card>

          <Card
            icon="notifications"
            tone="amber"
            title="Preferensi Notifikasi"
            desc="Atur kanal dan frekuensi pemberitahuan untuk akun ini."
          >
            <Switch
              checked={prefs.notifications.email}
              onChange={(value) => patchPref('email', value)}
              title="Notifikasi Email"
              desc="Kirim pemberitahuan penting ke alamat email akun."
              icon="mail"
            />
            <Switch
              checked={prefs.notifications.inApp}
              onChange={(value) => patchPref('inApp', value)}
              title="Notifikasi Dalam Aplikasi"
              desc="Tampilkan notifikasi pada lonceng di header aplikasi."
              icon="notifications"
            />
            <Switch
              checked={prefs.notifications.weekly}
              onChange={(value) => patchPref('weekly', value)}
              title="Ringkasan Mingguan"
              desc="Terima ringkasan aktivitas posko setiap akhir pekan."
              icon="description"
            />
          </Card>
        </div>

        <div className="settings-col">
          <Card
            icon="lock"
            tone="green"
            title="Keamanan & Kata Sandi"
            desc="Perbarui kredensial akun secara berkala untuk menjaga keamanan akses."
          >
            <div className="settings-fields settings-fields-single">
              <Field label="Kata Sandi Saat Ini">
                <input
                  className="input"
                  type="password"
                  value={password.current}
                  onChange={(event) =>
                    setPassword((current) => ({ ...current, current: event.target.value }))
                  }
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi saat ini"
                />
              </Field>
              <Field label="Kata Sandi Baru" hint="Minimal 6 karakter.">
                <input
                  className="input"
                  type="password"
                  value={password.next}
                  onChange={(event) =>
                    setPassword((current) => ({ ...current, next: event.target.value }))
                  }
                  autoComplete="new-password"
                  placeholder="Masukkan kata sandi baru"
                />
              </Field>
              <Field label="Konfirmasi Kata Sandi Baru">
                <input
                  className="input"
                  type="password"
                  value={password.confirm}
                  onChange={(event) =>
                    setPassword((current) => ({ ...current, confirm: event.target.value }))
                  }
                  autoComplete="new-password"
                  placeholder="Ulangi kata sandi baru"
                />
              </Field>
            </div>
            <div className="account-card-actions">
              <button type="button" className="btn btn-outline" onClick={handlePassword}>
                <Icon name="lock_reset" size={18} weight={480} />
                Perbarui Kata Sandi
              </button>
            </div>
            <p className="field-hint settings-hint">
              Prototipe ini belum terhubung ke backend autentikasi, sehingga perubahan kata
              sandi hanya berupa simulasi.
            </p>
          </Card>

          <Card
            icon="devices"
            tone="indigo"
            title="Sesi Akun"
            desc="Informasi sesi aktif yang sedang digunakan pada perangkat ini."
          >
            <div className="session-list">
              <div className="session-row">
                <span className="session-icon">
                  <Icon name="desktop_windows" size={19} weight={460} />
                </span>
                <div>
                  <p className="session-title">Perangkat ini</p>
                  <p className="session-meta">Browser saat ini · Akses aktif</p>
                </div>
                <span className="pill pill-success">Aktif</span>
              </div>
            </div>
            <p className="field-hint settings-hint">
              Perubahan profil akun disimpan pada sesi lokal dan langsung tampil di seluruh
              layar setelah disimpan.
            </p>
          </Card>
        </div>
      </div>
    </>
  )
}
