import { useEffect, useRef, useState } from 'react'
import { registrationRoles } from '../auth.js'
import AuthAside from './AuthAside.jsx'
import Icon from './Icon.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9][0-9\s-]{7,}$/

const initialForm = {
  name: '',
  contact: '',
  role: '',
  password: '',
  confirm: '',
}

function validate(form, agree) {
  if (!form.name.trim()) {
    return 'Nama lengkap wajib diisi.'
  }
  if (!form.contact.trim()) {
    return 'Email atau nomor HP wajib diisi.'
  }
  if (!emailPattern.test(form.contact.trim()) && !phonePattern.test(form.contact.trim())) {
    return 'Format email atau nomor HP belum valid.'
  }
  if (!form.role) {
    return 'Pilih peran Anda terlebih dahulu.'
  }
  if (form.password.length < 8) {
    return 'Kata sandi minimal 8 karakter.'
  }
  if (form.password !== form.confirm) {
    return 'Konfirmasi kata sandi belum sama.'
  }
  if (!agree) {
    return 'Centang persetujuan Syarat & Ketentuan untuk melanjutkan.'
  }
  return ''
}

export default function RegisterPage({ onBackToLogin, onHome, appName = 'Posko Cerdas' }) {
  const [form, setForm] = useState(initialForm)
  const [agree, setAgree] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const errorRef = useRef(null)

  const brandName = appName.trim() || 'Posko Cerdas'
  const selectedRole = registrationRoles.find((role) => role.value === form.role)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!error) return
    errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [error])

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setError('')
    setNotice('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validate(form, agree)
    if (message) {
      setError(message)
      setNotice('')
      return
    }
    setError('')
    setNotice('')
    setSubmitted(true)
    window.scrollTo(0, 0)
  }

  const handleDocument = (event, label) => {
    event.preventDefault()
    event.stopPropagation()
    setError('')
    setNotice(`${label} belum tersedia pada prototipe ini.`)
  }

  return (
    <div className="login">
      <AuthAside brandName={brandName} />

      <main className="login-main">
        <div className="login-mobile-head">
          <span className="login-mobile-mark">
            <Icon name="warehouse" size={30} weight={500} />
          </span>
          <h1 className="login-mobile-title">{brandName}</h1>
          <p className="login-mobile-sub">Daftar untuk Koordinator, Relawan &amp; UMKM</p>
        </div>

        <div className="login-stack">
          {onHome && (
            <button type="button" className="login-home" onClick={onHome}>
              <Icon name="arrow_back" size={18} weight={500} />
              Kembali ke beranda
            </button>
          )}

          {submitted ? (
            <section className="login-card register-success" role="status">
              <span className="register-success-mark">
                <Icon name="check_circle" size={40} filled />
              </span>
              <h2 className="register-success-title">Pendaftaran berhasil</h2>
              <p className="register-success-text">
                Akun <strong>{form.name.trim()}</strong> sebagai{' '}
                <strong>{selectedRole?.label}</strong> sudah dicatat pada prototipe ini. Data belum
                dikirim ke server karena backend belum tersedia.
              </p>
              <button
                type="button"
                className="btn btn-primary register-submit"
                onClick={onBackToLogin}
              >
                Kembali ke Halaman Masuk
              </button>
            </section>
          ) : (
            <section className="login-card register-card" aria-labelledby="register-title">
              <h1 className="register-title" id="register-title">
                Daftar Akun Baru
              </h1>
              <p className="register-sub">
                Lengkapi data diri Anda untuk mengajukan akses ke sistem {brandName}.
              </p>

              <form className="register-form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="register-name">
                    Nama Lengkap
                  </label>
                  <input
                    id="register-name"
                    className="input register-input"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Masukkan nama lengkap sesuai identitas"
                    value={form.name}
                    onChange={updateField('name')}
                    aria-invalid={Boolean(error)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="register-contact">
                    Email atau Nomor Telepon
                  </label>
                  <input
                    id="register-contact"
                    className="input register-input"
                    type="text"
                    name="contact"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="Contoh: nama@posko.id atau 081234567890"
                    value={form.contact}
                    onChange={updateField('contact')}
                    aria-invalid={Boolean(error)}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="register-role">
                    Peran
                  </label>
                  <select
                    id="register-role"
                    className={`select register-select ${form.role ? '' : 'is-placeholder'}`}
                    name="role"
                    value={form.role}
                    onChange={updateField('role')}
                    aria-invalid={Boolean(error)}
                  >
                    <option value="">Pilih peran Anda</option>
                    {registrationRoles.map((role) => (
                      <option key={role.id} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                  {selectedRole && (
                    <p className="register-role-hint">
                      <Icon name={selectedRole.icon} size={17} weight={500} />
                      <span>{selectedRole.description}</span>
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="register-password">
                    Kata Sandi
                  </label>
                  <div className="password-wrap">
                    <input
                      id="register-password"
                      className="input register-input"
                      type={showPassword ? 'text' : 'password'}
                      name="new-password"
                      autoComplete="new-password"
                      placeholder="Minimal 8 karakter"
                      value={form.password}
                      onChange={updateField('password')}
                      aria-invalid={Boolean(error)}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                      aria-pressed={showPassword}
                    >
                      <Icon
                        name={showPassword ? 'visibility_off' : 'visibility'}
                        size={20}
                        weight={450}
                      />
                    </button>
                  </div>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="register-confirm">
                    Konfirmasi Kata Sandi
                  </label>
                  <div className="password-wrap">
                    <input
                      id="register-confirm"
                      className="input register-input"
                      type={showConfirm ? 'text' : 'password'}
                      name="confirm-password"
                      autoComplete="new-password"
                      placeholder="Ulangi kata sandi Anda"
                      value={form.confirm}
                      onChange={updateField('confirm')}
                      aria-invalid={Boolean(error)}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirm((value) => !value)}
                      aria-label={
                        showConfirm
                          ? 'Sembunyikan konfirmasi kata sandi'
                          : 'Tampilkan konfirmasi kata sandi'
                      }
                      aria-pressed={showConfirm}
                    >
                      <Icon
                        name={showConfirm ? 'visibility_off' : 'visibility'}
                        size={20}
                        weight={450}
                      />
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="login-alert login-alert-error" role="alert" ref={errorRef}>
                    <Icon name="error" size={17} weight={500} />
                    <span>{error}</span>
                  </p>
                )}

                {notice && (
                  <p className="login-alert login-alert-info" role="status">
                    <Icon name="info" size={17} weight={500} />
                    <span>{notice}</span>
                  </p>
                )}

                <div className="register-terms">
                  <input
                    id="register-agree"
                    type="checkbox"
                    checked={agree}
                    onChange={(event) => {
                      setAgree(event.target.checked)
                      setError('')
                    }}
                  />
                  <label htmlFor="register-agree">
                    Saya menyetujui{' '}
                    <button
                      type="button"
                      className="register-terms-link"
                      onClick={(event) => handleDocument(event, 'Syarat & Ketentuan')}
                    >
                      Syarat &amp; Ketentuan
                    </button>{' '}
                    serta{' '}
                    <button
                      type="button"
                      className="register-terms-link"
                      onClick={(event) => handleDocument(event, 'Kebijakan Privasi')}
                    >
                      Kebijakan Privasi
                    </button>{' '}
                    {brandName}.
                  </label>
                </div>

                <button type="submit" className="btn btn-primary register-submit">
                  Daftar Sekarang
                  <Icon name="arrow_forward" size={19} weight={550} />
                </button>
              </form>

              <div className="register-switch">
                Sudah punya akun?{' '}
                <button type="button" className="login-link" onClick={onBackToLogin}>
                  Masuk di sini
                </button>
              </div>
            </section>
          )}

          <p className="login-mobile-alt">
            Sudah punya akun?{' '}
            <button type="button" className="login-link" onClick={onBackToLogin}>
              Masuk
            </button>
          </p>
        </div>
      </main>
    </div>
  )
}
