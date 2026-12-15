import { useState } from 'react'
import { authenticate, demoAccounts } from '../auth.js'
import AuthAside from './AuthAside.jsx'
import Icon from './Icon.jsx'

function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  )
}

export default function LoginPage({ onLogin, onRegister, onHome, appName = 'Posko Cerdas' }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [demoOpen, setDemoOpen] = useState(false)

  const brandName = appName.trim() || 'Posko Cerdas'

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('')
    const result = authenticate(identifier, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setError('')
    onLogin(result.account, remember)
  }

  const handleUnavailable = (feature) => {
    setError('')
    setNotice(`${feature} belum tersedia pada prototipe ini. Gunakan akun demo di bawah.`)
  }

  const goToRegister = () => {
    setError('')
    setNotice('')
    if (onRegister) {
      onRegister()
      return
    }
    handleUnavailable('Pendaftaran akun baru')
  }

  const fillDemo = (account) => {
    setIdentifier(account.username)
    setPassword(account.password)
    setError('')
    setNotice('')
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
          <p className="login-mobile-sub">Masuk untuk Koordinator, Relawan &amp; UMKM</p>
        </div>

        <div className="login-stack">
          {onHome && (
            <button type="button" className="login-home" onClick={onHome}>
              <Icon name="arrow_back" size={18} weight={500} />
              Kembali ke beranda
            </button>
          )}

          <section className="login-card" aria-labelledby="login-title">
            <h1 className="login-title" id="login-title">
              Masuk ke Akun Anda
            </h1>
            <p className="login-sub">
              Gunakan akun koordinator posko atau mitra UMKM terdaftar untuk melanjutkan.
            </p>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field-label" htmlFor="login-identifier">
                  Email / Username
                </label>
                <input
                  id="login-identifier"
                  className="input login-input"
                  type="text"
                  name="username"
                  autoComplete="username"
                  placeholder="nama@poskocerdas.id atau username"
                  value={identifier}
                  onChange={(event) => {
                    setIdentifier(event.target.value)
                    setError('')
                  }}
                  aria-invalid={Boolean(error)}
                />
              </div>

              <div className="field">
                <label className="field-label" htmlFor="login-password">
                  Kata Sandi
                </label>
                <div className="password-wrap">
                  <input
                    id="login-password"
                    className="input login-input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      setError('')
                    }}
                    aria-invalid={Boolean(error)}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    aria-pressed={showPassword}
                  >
                    <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={20} weight={450} />
                  </button>
                </div>
              </div>

              {error && (
                <p className="login-alert login-alert-error" role="alert">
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

              <div className="login-row">
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  <span>Ingat saya</span>
                </label>
                <button
                  type="button"
                  className="login-link"
                  onClick={() => handleUnavailable('Pemulihan kata sandi')}
                >
                  Lupa kata sandi?
                </button>
              </div>

              <button type="submit" className="btn btn-primary login-submit">
                Masuk
              </button>

              <button
                type="button"
                className="login-google"
                onClick={() => handleUnavailable('Login dengan Google')}
              >
                <GoogleIcon size={18} />
                Masuk dengan Google
              </button>

              <p className="login-alt">
                Belum punya akun?{' '}
                <button type="button" className="login-link" onClick={goToRegister}>
                  Daftar sekarang
                </button>
              </p>

              <div className="login-divider">atau</div>

              <button
                type="button"
                className="login-warga"
                onClick={() => handleUnavailable('Pelaporan kebutuhan warga')}
              >
                <Icon name="campaign" size={19} weight={500} />
                Lapor Kebutuhan Warga Tanpa Login
              </button>
            </form>
          </section>

          <p className="login-mobile-alt">
            Belum punya akun?{' '}
            <button type="button" className="login-link" onClick={goToRegister}>
              Daftar
            </button>
          </p>

          <section className={`login-demo ${demoOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="login-demo-head"
              onClick={() => setDemoOpen((open) => !open)}
              aria-expanded={demoOpen}
            >
              <Icon name="key" size={18} weight={500} />
              <span className="login-demo-label">
                Akun demo &amp; kata sandi (sebelum ada backend)
              </span>
              <Icon
                name={demoOpen ? 'expand_less' : 'expand_more'}
                size={20}
                className="login-demo-chev"
              />
            </button>

            {demoOpen && (
              <div className="login-demo-body">
                <p className="login-demo-note">
                  Klik “Gunakan” untuk mengisi formulir otomatis. Semua akun bersifat fiktif.
                </p>
                {demoAccounts.map((account) => (
                  <div key={account.id} className="demo-row">
                    <span className="demo-icon">
                      <Icon name={account.icon} size={18} weight={460} />
                    </span>
                    <div className="demo-meta">
                      <p className="demo-role">{account.roleLabel}</p>
                      <p className="demo-cred">
                        <code>{account.email}</code>
                        <span className="demo-sep">•</span>
                        <code>{account.password}</code>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => fillDemo(account)}
                    >
                      Gunakan
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
