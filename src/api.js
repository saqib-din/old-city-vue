// Client for the Node API (server/). Admin calls carry the bearer token from sign-in.
import { ref } from 'vue'

const KEY = 'oc-admin-token'
export const token = ref(localStorage.getItem(KEY) || '')
export function setToken(t) {
  token.value = t || ''
  t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY)
}

export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

/**
 * api('/licenses')                         → JSON
 * api('/licenses/1/pdf', { as: 'bytes' })  → Uint8Array
 * api('/licenses/1/pdf', { method: 'PUT', pdf: bytes })
 */
export async function api(path, { method = 'GET', body, pdf, as = 'json', query, headers: extra } = {}) {
  const headers = { ...extra }
  if (token.value) headers.Authorization = 'Bearer ' + token.value
  let payload
  if (pdf) { headers['Content-Type'] = 'application/pdf'; payload = pdf }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body) }
  const qs = query ? '?' + new URLSearchParams(query) : ''
  let res
  try {
    res = await fetch('/api' + path + qs, { method, headers, body: payload, cache: 'no-store' })
  } catch {
    throw new ApiError(0, 'network')
  }
  if (res.status === 401 && token.value) setToken('')
  if (!res.ok) {
    let msg = res.statusText
    try { msg = (await res.json()).error || msg } catch { /* not JSON */ }
    throw new ApiError(res.status, msg)
  }
  if (as === 'bytes') return new Uint8Array(await res.arrayBuffer())
  if (res.status === 204) return null
  return res.json()
}

export function saveFile(data, name, type = 'application/pdf') {
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
