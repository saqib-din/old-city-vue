import { createI18n } from 'vue-i18n'
import en from '../locales/en.json'
import { registerContent } from '../data/content'

const KEY = 'oc-lang'
export const LOCALES = [
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'عربي', dir: 'rtl' }
]

function initialLocale() {
  try {
    const saved = localStorage.getItem(KEY)
    if (LOCALES.some((l) => l.code === saved)) return saved
  } catch (e) { /* storage unavailable */ }
  return 'en' // English is the default language
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { en },
  warnHtmlMessage: false
})

function applyDocument(code) {
  const l = LOCALES.find((x) => x.code === code) || LOCALES[0]
  const html = document.documentElement
  html.lang = l.code
  html.dir = l.dir
}
applyDocument(i18n.global.locale.value)

// Only English ships in the main bundle; other languages are fetched on first use.
const loaded = { en: Promise.resolve() }
const loaders = {
  ar: () => Promise.all([import('../locales/ar.json'), import('../locales/content.ar.json')])
}
export function loadLocale(code) {
  if (!loaded[code]) {
    loaded[code] = loaders[code]().then(([m, c]) => {
      i18n.global.setLocaleMessage(code, m.default)
      registerContent(code, c.default)
    }).catch((e) => { delete loaded[code]; throw e })
  }
  return loaded[code]
}
/** resolves once the saved language is ready, so the first paint is never in the wrong language */
export const localeReady = loadLocale(i18n.global.locale.value).catch(() => { i18n.global.locale.value = 'en'; applyDocument('en') })

export async function setLocale(code) {
  if (!LOCALES.some((l) => l.code === code)) return
  try { await loadLocale(code) } catch (e) { return }
  i18n.global.locale.value = code
  applyDocument(code)
  try { localStorage.setItem(KEY, code) } catch (e) { /* storage unavailable */ }
}

export const isRtl = () => i18n.global.locale.value === 'ar'
