const STORAGE_KEY = 'posko-cerdas.settings.v1'

export const colorThemes = [
  { id: 'biru-tua', label: 'Biru Tua', accent: '#1a55d6', dark: '#1445b3', soft: '#eaf1ff' },
  { id: 'hijau', label: 'Hijau', accent: '#17824a', dark: '#126b3d', soft: '#e6f6ec' },
  { id: 'merah', label: 'Merah', accent: '#c4382f', dark: '#a32c25', soft: '#fdeaea' },
  { id: 'biru', label: 'Biru Terang', accent: '#2f80ed', dark: '#2668c4', soft: '#e8f2ff' },
]

export const iconOptions = [
  'emergency',
  'local_hospital',
  'health_and_safety',
  'sos',
  'crisis_alert',
  'home_work',
  'warehouse',
  'holiday_village',
  'shield',
  'security',
  'volunteer_activism',
  'support',
  'medical_services',
  'local_shipping',
  'water_drop',
  'restaurant',
]

export const iconSlots = [
  { id: 'darurat', label: 'Tanda Darurat' },
  { id: 'daruratUtama', label: 'Darurat' },
  { id: 'utama', label: 'Posko Utama' },
  { id: 'perlindungan', label: 'Perlindungan' },
  { id: 'bantuan', label: 'Bantuan' },
]

export const defaultSettings = {
  identity: {
    appName: 'Posko Cerdas',
    tagline: 'Sistem Koordinasi Bantuan',
    reservePosko: 'Posko Cadangan',
    colorTheme: 'biru-tua',
    icons: {
      darurat: { icon: 'emergency', image: '' },
      daruratUtama: { icon: 'local_hospital', image: '' },
      utama: { icon: 'home_work', image: '' },
      perlindungan: { icon: 'shield', image: '' },
      bantuan: { icon: 'volunteer_activism', image: '' },
    },
  },
  ai: {
    mode: 'penuh',
    confidence: 70,
    maxSteps: 12,
    budgetLevel1: 60,
    budgetLevel2: 150,
    radiusLevel1: 8,
    radiusLevel2: 15,
    allowClassC: false,
  },
  integration: {
    telegram: true,
    webhookUrl: 'https://api.poskocerdas.id/v1/webhooks/telegram-sim',
  },
}

export const themeById = (id) =>
  colorThemes.find((theme) => theme.id === id) ?? colorThemes[0]

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

function mergeDefaults(base, override) {
  if (!isPlainObject(override)) return base
  const merged = { ...base }
  Object.keys(override).forEach((key) => {
    const baseValue = base[key]
    const nextValue = override[key]
    merged[key] =
      isPlainObject(baseValue) && isPlainObject(nextValue)
        ? mergeDefaults(baseValue, nextValue)
        : nextValue
  })
  return merged
}

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return mergeDefaults(defaultSettings, {})
    return mergeDefaults(defaultSettings, JSON.parse(raw))
  } catch {
    return mergeDefaults(defaultSettings, {})
  }
}

export function saveSettings(settings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}

export function clearSettings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}
