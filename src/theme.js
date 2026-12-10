import { ref } from 'vue'

const KEY = 'oc-theme'
const META = { light: '#ffffff', dark: '#090b0f' }

// index.html already applied the saved choice or the system preference before first paint
export const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function apply(t) {
  theme.value = t
  document.documentElement.dataset.theme = t
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', META[t])
}

export function setTheme(t) {
  apply(t)
  try { localStorage.setItem(KEY, t) } catch (e) { /* storage unavailable */ }
}

export const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')

apply(theme.value)

// follow the system setting until the visitor picks a theme themselves
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', (e) => {
    let saved = null
    try { saved = localStorage.getItem(KEY) } catch (err) { /* storage unavailable */ }
    if (!saved) apply(e.matches ? 'dark' : 'light')
  })
}
