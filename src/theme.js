import { ref } from 'vue'

const KEY = 'oc-theme'
export const theme = ref(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function setTheme(t) {
  theme.value = t
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch (e) { /* private mode */ }
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t === 'light' ? '#ffffff' : '#07090d')
}

export const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')
