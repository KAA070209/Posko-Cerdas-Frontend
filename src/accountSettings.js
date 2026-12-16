const STORAGE_KEY = 'posko-cerdas.account-settings.v1'

export const defaultAccountSettings = {
  notifications: {
    email: true,
    inApp: true,
    weekly: false,
  },
}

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

export function loadAccountSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return mergeDefaults(defaultAccountSettings, {})
    return mergeDefaults(defaultAccountSettings, JSON.parse(raw))
  } catch {
    return mergeDefaults(defaultAccountSettings, {})
  }
}

export function saveAccountSettings(settings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}
