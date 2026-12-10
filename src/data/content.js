// Localised view of the site data.
// English text lives in ./site.js (the source catalogue). Every other language
// supplies a translation file in src/locales/content.<code>.json that is laid
// over the English data: objects merge key by key, arrays merge item by item,
// and materials / services are matched by slug.
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import * as base from './site'
// translation overlays are registered by src/i18n when a language is loaded
const cache = {}
const overlays = {}
export function registerContent(code, o) {
  overlays[code] = o
  delete cache[code]
}

function merge(b, o) {
  if (o === undefined || o === null) return b
  if (Array.isArray(b)) return b.map((item, i) => merge(item, Array.isArray(o) ? o[i] : undefined))
  if (b && typeof b === 'object') {
    const out = { ...b }
    for (const k of Object.keys(o)) out[k] = k in b ? merge(b[k], o[k]) : o[k]
    return out
  }
  return o
}
const bySlug = (list, o = {}) => list.map((x) => merge(x, o[x.slug]))

export function contentFor(code) {
  if (cache[code]) return cache[code]
  const o = overlays[code] || {}
  const c = {
    site: merge(base.site, o.site),
    yards: merge(base.yards, o.yards),
    deliveryAreas: merge(base.deliveryAreas, o.deliveryAreas),
    truckBans: base.truckBans,
    trucks: merge(base.trucks, o.trucks),
    materials: bySlug(base.materials, o.materials),
    services: bySlug(base.services, o.services),
    equipment: merge(base.equipment, o.equipment),
    hirePlans: merge(base.hirePlans, o.hirePlans),
    group: merge(base.group, o.group),
    faqs: merge(base.faqs, o.faqs)
  }
  c.findMaterial = (slug) => c.materials.find((m) => m.slug === slug)
  c.findService = (slug) => c.services.find((s) => s.slug === slug)
  cache[code] = c
  return c
}

/** Reactive, localised content. Use as `const c = useContent()` then `c.value.materials`. */
export function useContent() {
  const { locale } = useI18n()
  return computed(() => contentFor(locale.value))
}

/** WhatsApp deep link with a localised, pre-filled message. */
export function useWa() {
  const { t } = useI18n()
  return (key = 'wa.default', params = {}) =>
    `https://wa.me/${base.site.whatsapp}?text=${encodeURIComponent(t(key, params))}`
}
