/**
 * Autentikasi dummy — dipakai sementara sebelum backend tersedia.
 * Semua akun di bawah ini fiktif dan hanya untuk keperluan prototipe.
 */

const SESSION_KEY = 'posko-cerdas.session.v1'

export const demoAccounts = [
  {
    id: 'USR-01',
    username: 'admin',
    email: 'admin@poskocerdas.id',
    password: 'admin123',
    name: 'Admin System',
    role: 'admin',
    roleLabel: 'Admin',
    scope: 'Semua Posko',
    description: 'Mengelola pengguna, posko, katalog pemasok, dan data master.',
    icon: 'admin_panel_settings',
  },
  {
    id: 'USR-02',
    username: 'koordinator',
    email: 'ratna@poskocerdas.id',
    password: 'koordinator123',
    name: 'Bu Ratna',
    role: 'koordinator',
    roleLabel: 'Koordinator Posko',
    scope: 'Posko Utama Sektor A',
    description:
      'Mengelola kebutuhan, memantau AI Agent, serta menyetujui distribusi dan pembelian.',
    icon: 'supervisor_account',
  },
  {
    id: 'USR-03',
    username: 'relawan',
    email: 'ahmad@poskocerdas.id',
    password: 'relawan123',
    name: 'Ahmad Fauzi',
    role: 'relawan',
    roleLabel: 'Relawan',
    scope: 'Posko Utama Sektor A',
    description: 'Menerima tugas, melihat informasi distribusi, dan memperbarui status tugas.',
    icon: 'volunteer_activism',
  },
  {
    id: 'USR-04',
    username: 'umkm',
    email: 'yanti@poskocerdas.id',
    password: 'umkm123',
    name: 'Bu Yanti',
    role: 'pemasok',
    roleLabel: 'Pemasok UMKM',
    scope: 'Depot Air Sumber Jaya',
    description: 'Menerima pesanan, menyetujui, menolak, atau mengubah ketersediaan barang.',
    icon: 'storefront',
  },
  {
    id: 'USR-05',
    username: 'warga',
    email: 'warga@poskocerdas.id',
    password: 'warga123',
    name: 'Warga Pelapor',
    role: 'pelapor',
    roleLabel: 'Pelapor (Warga)',
    scope: 'Kecamatan Fiktif',
    description: 'Mengirim laporan kebutuhan bantuan melalui teks, suara, atau foto.',
    icon: 'campaign',
  },
]

/**
 * Peran yang boleh dipilih saat pendaftaran mandiri.
 * `id` mengikuti daftar peran pada skema backend (3, 4, 5).
 */
export const registrationRoles = [
  {
    id: 2,
    value: 'koordinator',
    label: 'Koordinator Posko',
    description:
      'Mengelola operasional posko, memantau peta situasi, dan memberikan persetujuan transaksi darurat.',
    icon: 'manage_accounts',
  },
  {
    id: 3,
    value: 'relawan',
    label: 'Relawan',
    description: 'Menerima tugas, melihat informasi distribusi, dan memperbarui status tugas.',
    icon: 'volunteer_activism',
  },
  {
    id: 4,
    value: 'pemasok',
    label: 'Pemasok UMKM',
    description: 'Menerima pesanan, menyetujui, menolak, atau mengubah ketersediaan barang.',
    icon: 'storefront',
  },
  {
    id: 5,
    value: 'pelapor',
    label: 'Pelapor (Warga)',
    description: 'Mengirim laporan kebutuhan bantuan melalui teks, suara, atau foto.',
    icon: 'campaign',
  },
]

const withoutPassword = ({ password, ...account }) => account

export function authenticate(identifier, password) {
  const key = identifier.trim().toLowerCase()

  if (!key || !password) {
    return { ok: false, error: 'Email/username dan kata sandi wajib diisi.' }
  }

  const account = demoAccounts.find(
    (item) => item.email.toLowerCase() === key || item.username.toLowerCase() === key,
  )

  if (!account) {
    return {
      ok: false,
      error: 'Akun tidak ditemukan. Gunakan email atau username yang terdaftar.',
    }
  }

  if (account.password !== password) {
    return {
      ok: false,
      error: 'Kata sandi salah. Periksa kembali atau gunakan salah satu akun demo di bawah.',
    }
  }

  return { ok: true, account: withoutPassword(account) }
}

export function saveSession(account, remember = true) {
  const payload = JSON.stringify({ account, signedInAt: Date.now() })
  try {
    if (remember) {
      window.localStorage.setItem(SESSION_KEY, payload)
      window.sessionStorage.removeItem(SESSION_KEY)
    } else {
      window.sessionStorage.setItem(SESSION_KEY, payload)
      window.localStorage.removeItem(SESSION_KEY)
    }
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}

export function updateSession(account) {
  try {
    for (const store of [window.localStorage, window.sessionStorage]) {
      const raw = store.getItem(SESSION_KEY)
      if (!raw) continue
      const current = JSON.parse(raw)
      store.setItem(
        SESSION_KEY,
        JSON.stringify({
          ...current,
          account,
          signedInAt: current.signedInAt ?? Date.now(),
        }),
      )
    }
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}

export function loadSession() {
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ?? window.sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw).account ?? null
  } catch {
    return null
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY)
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}
