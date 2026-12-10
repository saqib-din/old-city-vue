// Tiny global toast queue: toast('Saved', 'success') · types: success | error | info
import { reactive } from 'vue'

export const toasts = reactive([])
let uid = 0

export function toast(text, type = 'info', ms = 4200) {
  const id = ++uid
  toasts.push({ id, text, type })
  setTimeout(() => dismiss(id), ms)
  return id
}
export function dismiss(id) {
  const i = toasts.findIndex((t) => t.id === id)
  if (i > -1) toasts.splice(i, 1)
}
