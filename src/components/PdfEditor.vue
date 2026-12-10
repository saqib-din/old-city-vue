<script setup>
// Direct PDF text editor.
//  • pdf.js renders the page and getTextContent() gives every text run with its position,
//    size, font and width; an editable box is laid exactly over each run.
//  • Background and ink colours are sampled from the rendered canvas.
//  • On save, pdf-lib loads the ORIGINAL file and — only for edited runs — paints a
//    background-coloured rectangle over the old run and writes the new text at the same
//    baseline (auto-shrunk to the original width). Everything else is left untouched.
//  • Text the standard PDF fonts cannot encode (e.g. Arabic) is drawn as a sharp image.
//  • For documents issued by an authority (official = true) every page of the saved file
//    is stamped "EDITED COPY — NOT AN OFFICIAL DOCUMENT".
import { ref, reactive, computed, shallowRef, nextTick, onMounted, onBeforeUnmount, watch, markRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import * as pdfjsLib from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import PdfViewer from './PdfViewer.vue'
import { toast } from '../composables/toast'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

const props = defineProps({
  bytes: { type: Uint8Array, required: true },
  fileName: { type: String, default: 'document.pdf' },
  official: { type: Boolean, default: false },
  saving: { type: Boolean, default: false }
})
const emit = defineEmits(['save', 'download', 'dirty'])
const { t } = useI18n()

const PX = 96 / 72
const status = ref('loading')
const doc = shallowRef(null)
const pages = ref([]) // { w, h, items: [], sampled }
const page = ref(1)
const pageInput = ref(1)
const zoom = ref(1)
const scanned = ref(false)
const canvas = ref(null)
const stage = ref(null)
let renderTask = null

const tool = ref('edit') // edit | add | whiteout
const opts = reactive({ size: 12, bold: false, color: '#111111' })
const edits = reactive({}) // run key → new text
const added = ref([]) // { id, page, x, y, size, bold, color, text }
const whiteouts = ref([]) // { id, page, x, y, w, h } — PDF units, lower-left origin
const sel = ref(null)
const rev = ref(0)
const undoStack = []
const redoStack = []
const canUndo = ref(false)
const canRedo = ref(false)
let uid = 0

const S = computed(() => zoom.value * PX)
const cur = computed(() => pages.value[page.value - 1])
const total = computed(() => pages.value.length)
const pct = computed(() => Math.round(zoom.value * 100) + '%')
const changeCount = computed(() => Object.keys(edits).length + added.value.filter((a) => a.text.trim()).length + whiteouts.value.length)
watch(changeCount, (n) => emit('dirty', n > 0))
watch(page, (n) => { pageInput.value = n })

/* ── fonts ── */
function fontInfo(run) {
  const n = `${run.fontReal || ''} ${run.family || ''}`
  const fam = /courier|mono/i.test(n) ? 'Courier' : /times|georgia|garamond|roman|(^|[^-])serif/i.test(n) && !/sans/i.test(n) ? 'Times' : 'Helvetica'
  const bold = run.bold || /bold|black|heavy|semibold|demi/i.test(n)
  const italic = run.italic || /italic|oblique/i.test(n)
  return { fam, bold, italic }
}
function stdKey({ fam, bold, italic }) {
  if (fam === 'Times') return 'TimesRoman' + (bold && italic ? 'BoldItalic' : bold ? 'Bold' : italic ? 'Italic' : '')
  return fam + (bold && italic ? 'BoldOblique' : bold ? 'Bold' : italic ? 'Oblique' : '')
}
const CSS_FAM = { Helvetica: 'Arial, Helvetica, "Tajawal", sans-serif', Times: '"Times New Roman", Times, serif', Courier: '"Courier New", Courier, monospace' }

/* ── load ── */
async function load() {
  status.value = 'loading'
  try {
    doc.value?.destroy()
    doc.value = await pdfjsLib.getDocument({ data: props.bytes.slice() }).promise
    const list = []
    let chars = 0
    for (let n = 1; n <= doc.value.numPages; n++) {
      const p = await doc.value.getPage(n)
      const vp = p.getViewport({ scale: 1 })
      const tc = await p.getTextContent()
      const items = []
      tc.items.forEach((it, k) => {
        if (!it.str || !it.str.trim()) return
        chars += it.str.trim().length
        const [, b, c, d, e, f] = it.transform
        if (Math.abs(b) > 0.01 || Math.abs(c) > 0.01 || p.rotate) return // rotated runs stay untouched
        const size = Math.abs(d)
        if (size < 2) return
        const [vx, vy] = vp.convertToViewportPoint(e, f)
        items.push({ key: `${n}:${k}`, page: n - 1, str: it.str, x: e, y: f, w: it.width, size, vx, vy, dir: it.dir, font: it.fontName, family: tc.styles[it.fontName]?.fontFamily || '', bg: '#ffffff', ink: '#000000' })
      })
      list.push({ w: vp.width, h: vp.height, items, sampled: false, vp: markRaw(vp) })
    }
    pages.value = list
    scanned.value = chars < 10
    if (scanned.value) tool.value = 'add'
    status.value = 'ready'
    await nextTick()
    fit()
  } catch (e) {
    console.warn('[editor]', e)
    status.value = 'error'
  }
}

/* ── render the current page ── */
let renderTimer = 0
function scheduleRender() { clearTimeout(renderTimer); renderTimer = setTimeout(render, 60) }
async function render() {
  const c = canvas.value
  if (!c || !doc.value) return
  renderTask?.cancel()
  const p = await doc.value.getPage(page.value)
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
  const vp = p.getViewport({ scale: S.value * dpr })
  c.width = Math.floor(vp.width)
  c.height = Math.floor(vp.height)
  renderTask = p.render({ canvasContext: c.getContext('2d', { willReadFrequently: true }), viewport: vp })
  try { await renderTask.promise } catch (e) { if (e?.name !== 'RenderingCancelledException') console.warn(e); return }
  const info = cur.value
  if (info && !info.sampled) {
    info.sampled = true
    sampleColours(c, info, S.value * dpr)
    for (const run of info.items) {
      try {
        if (p.commonObjs.has(run.font)) {
          const f = p.commonObjs.get(run.font)
          run.fontReal = f?.name || ''
          run.bold = !!f?.bold || !!f?.black
          run.italic = !!f?.italic
        }
      } catch { /* font not resolved yet — family from styles is used */ }
    }
  }
}

/** Picks each run's background (most common colour around it) and ink (strongest contrast inside). */
function sampleColours(c, info, k) {
  const ctx = c.getContext('2d', { willReadFrequently: true })
  const hex = (r, g, b) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
  for (const run of info.items) {
    const x0 = Math.max(0, Math.floor((run.vx - 2) * k))
    const y0 = Math.max(0, Math.floor((run.vy - run.size * 0.95) * k))
    const w = Math.min(c.width - x0, Math.ceil((run.w + 4) * k))
    const h = Math.min(c.height - y0, Math.ceil(run.size * 1.25 * k))
    if (w < 2 || h < 2) continue
    const px = ctx.getImageData(x0, y0, w, h).data
    const buckets = new Map()
    const edge = (x, y) => {
      const i = (y * w + x) * 4
      const key = (px[i] >> 4) + ',' + (px[i + 1] >> 4) + ',' + (px[i + 2] >> 4)
      const b = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 }
      b.n++; b.r += px[i]; b.g += px[i + 1]; b.b += px[i + 2]
      buckets.set(key, b)
    }
    for (let x = 0; x < w; x++) { edge(x, 0); edge(x, h - 1) }
    for (let y = 0; y < h; y++) { edge(0, y); edge(w - 1, y) }
    let best = null
    for (const b of buckets.values()) if (!best || b.n > best.n) best = b
    const bg = best ? [best.r / best.n, best.g / best.n, best.b / best.n].map(Math.round) : [255, 255, 255]
    let far = 0
    let ink = [0, 0, 0]
    for (let i = 0; i < px.length; i += 16) {
      const d = Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2])
      if (d > far) { far = d; ink = [px[i], px[i + 1], px[i + 2]] }
    }
    run.bg = hex(...bg)
    run.ink = far > 60 ? hex(...ink) : '#000000'
  }
}

/* ── zoom & paging ── */
function setZoom(z) { zoom.value = Math.min(4, Math.max(0.3, +z.toFixed(3))); scheduleRender() }
function fit() {
  const el = stage.value
  if (!el || !cur.value) return
  setZoom((el.clientWidth - 32) / (cur.value.w * PX))
}
function go(n) {
  const v = Math.min(total.value, Math.max(1, n | 0))
  if (v !== page.value) { page.value = v; sel.value = null; scheduleRender() }
  else pageInput.value = v
}

/* ── history ── */
const snapshot = () => JSON.stringify({ edits, added: added.value, whiteouts: whiteouts.value })
function restore(json) {
  const s = JSON.parse(json)
  Object.keys(edits).forEach((k) => delete edits[k])
  Object.assign(edits, s.edits)
  added.value = s.added
  whiteouts.value = s.whiteouts
  sel.value = null
  rev.value++
}
function commit(before = snapshot()) {
  undoStack.push(before)
  if (undoStack.length > 200) undoStack.shift()
  redoStack.length = 0
  canUndo.value = true
  canRedo.value = false
}
function undo() {
  if (!undoStack.length) return
  redoStack.push(snapshot())
  restore(undoStack.pop())
  canUndo.value = undoStack.length > 0
  canRedo.value = true
}
function redo() {
  if (!redoStack.length) return
  undoStack.push(snapshot())
  restore(redoStack.pop())
  canUndo.value = true
  canRedo.value = redoStack.length > 0
}
function resetAll() {
  if (!changeCount.value || !window.confirm(t('editor.confirmReset'))) return
  commit()
  restore(JSON.stringify({ edits: {}, added: [], whiteouts: [] }))
}

/* ── editing existing text ── */
let before = null
const runText = (run) => (run.key in edits ? edits[run.key] : run.str)
function runFocus() { before = snapshot() }
function runInput(run, e) {
  const v = e.target.innerText.replace(/\n/g, ' ')
  if (v === run.str) delete edits[run.key]
  else edits[run.key] = v
}
function runBlur() {
  if (before && before !== snapshot()) commit(before)
  before = null
}
function plainPaste(e) {
  e.preventDefault()
  document.execCommand('insertText', false, (e.clipboardData?.getData('text/plain') || '').replace(/\s*\n\s*/g, ' '))
}
function runStyle(run) {
  const f = fontInfo(run)
  const on = run.key in edits
  return {
    left: run.vx * S.value + 'px',
    top: (run.vy - run.size * 0.86) * S.value + 'px',
    minWidth: Math.max(run.w, run.size * 0.6) * S.value + 'px',
    height: run.size * 1.12 * S.value + 'px',
    lineHeight: run.size * 1.12 * S.value + 'px',
    fontSize: run.size * S.value + 'px',
    fontFamily: CSS_FAM[f.fam],
    fontWeight: f.bold ? 700 : 400,
    fontStyle: f.italic ? 'italic' : 'normal',
    '--ink': run.ink,
    '--bg': run.bg,
    ...(on ? { color: run.ink, background: run.bg } : {})
  }
}

/* ── pointer on the page: add text / draw whiteout ── */
const drag = ref(null)
function toPdf(e) {
  const r = e.currentTarget.getBoundingClientRect()
  const vx = (e.clientX - r.left) / S.value
  const vy = (e.clientY - r.top) / S.value
  const [x, y] = cur.value.vp.convertToPdfPoint(vx, vy)
  return { vx, vy, x, y }
}
function layerDown(e) {
  if (e.target !== e.currentTarget) return
  sel.value = null
  if (tool.value === 'add') {
    e.preventDefault()
    const p = toPdf(e)
    pendingAdd = snapshot() // history entry is written on blur, as one step with the typed text
    const id = 'n' + ++uid
    added.value.push({ id, page: page.value - 1, x: p.x, y: p.y - opts.size * 0.35, size: opts.size, bold: opts.bold, color: opts.color, text: '' })
    sel.value = id
    nextTick(() => document.querySelector(`[data-add="${id}"]`)?.focus())
  } else if (tool.value === 'whiteout') {
    e.preventDefault()
    const p = toPdf(e)
    drag.value = { x0: p.vx, y0: p.vy, x1: p.vx, y1: p.vy }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
}
function layerMove(e) {
  if (!drag.value) return
  const p = toPdf(e)
  drag.value.x1 = p.vx
  drag.value.y1 = p.vy
}
function layerUp() {
  const d = drag.value
  drag.value = null
  if (!d) return
  const [ax, ay] = cur.value.vp.convertToPdfPoint(Math.min(d.x0, d.x1), Math.max(d.y0, d.y1))
  const [bx, by] = cur.value.vp.convertToPdfPoint(Math.max(d.x0, d.x1), Math.min(d.y0, d.y1))
  const w = Math.abs(bx - ax)
  const h = Math.abs(by - ay)
  if (w < 3 || h < 3) return
  commit()
  const id = 'w' + ++uid
  whiteouts.value.push({ id, page: page.value - 1, x: Math.min(ax, bx), y: Math.min(ay, by), w, h })
  sel.value = id
}
const dragStyle = computed(() => {
  const d = drag.value
  if (!d) return null
  return { left: Math.min(d.x0, d.x1) * S.value + 'px', top: Math.min(d.y0, d.y1) * S.value + 'px', width: Math.abs(d.x1 - d.x0) * S.value + 'px', height: Math.abs(d.y1 - d.y0) * S.value + 'px' }
})
function woStyle(w) {
  const [ax, ay] = cur.value.vp.convertToViewportPoint(w.x, w.y + w.h)
  const [bx, by] = cur.value.vp.convertToViewportPoint(w.x + w.w, w.y)
  return { left: Math.min(ax, bx) * S.value + 'px', top: Math.min(ay, by) * S.value + 'px', width: Math.abs(bx - ax) * S.value + 'px', height: Math.abs(by - ay) * S.value + 'px' }
}
function addStyle(a) {
  const [vx, vy] = cur.value.vp.convertToViewportPoint(a.x, a.y)
  return { left: vx * S.value + 'px', top: (vy - a.size * 0.86) * S.value + 'px', fontSize: a.size * S.value + 'px', lineHeight: a.size * 1.12 * S.value + 'px', fontWeight: a.bold ? 700 : 400, color: a.color }
}
let addBefore = null
let pendingAdd = null
function addFocus(a) { sel.value = a.id; addBefore = pendingAdd || snapshot(); pendingAdd = null; Object.assign(opts, { size: a.size, bold: a.bold, color: a.color }) }
function addInput(a, e) { a.text = e.target.innerText.replace(/\n/g, ' ') }
function addBlur(a) {
  if (!a.text.trim()) {
    added.value = added.value.filter((x) => x.id !== a.id) // an empty box just disappears
    if (sel.value === a.id) sel.value = null
  } else if (addBefore && addBefore !== snapshot()) commit(addBefore)
  addBefore = null
}
/** Changing size / bold / colour also updates the selected new text. */
function setOpt(k, v) {
  opts[k] = v
  const a = added.value.find((x) => x.id === sel.value)
  if (a && a[k] !== v) { commit(); a[k] = v }
}
function removeSelected() {
  if (!sel.value) return
  commit()
  added.value = added.value.filter((a) => a.id !== sel.value)
  whiteouts.value = whiteouts.value.filter((w) => w.id !== sel.value)
  sel.value = null
}
const selDeletable = computed(() => added.value.some((a) => a.id === sel.value) || whiteouts.value.some((w) => w.id === sel.value))

function onKey(e) {
  const typing = document.activeElement?.isContentEditable || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)
  const k = e.key.toLowerCase()
  if ((e.ctrlKey || e.metaKey) && !typing && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo() }
  else if ((e.ctrlKey || e.metaKey) && !typing && k === 'y') { e.preventDefault(); redo() }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && !typing && selDeletable.value) { e.preventDefault(); removeSelected() }
  else if (e.key === 'Escape' && preview.value) closePreview()
}

/* ── build the edited PDF with pdf-lib ── */
/** Room a run can grow into: up to the next text on the same line (or the previous one for RTL), else the page margin. */
function freeWidth(run, info) {
  const gap = run.size * 0.6
  const sameLine = info.items.filter((o) => o !== run && Math.abs(o.y - run.y) < run.size * 0.5)
  if (run.dir === 'rtl') {
    const left = sameLine.filter((o) => o.x + o.w <= run.x + 1).reduce((m, o) => Math.max(m, o.x + o.w), 24)
    return Math.max(run.w, run.x + run.w - left - gap)
  }
  const right = sameLine.filter((o) => o.x >= run.x + run.w - 1).reduce((m, o) => Math.min(m, o.x), info.w - 24)
  return Math.max(run.w, run.size, right - run.x - gap)
}

function rgbOf(hex, rgb) {
  const n = parseInt(hex.slice(1), 16)
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}
async function build() {
  const { PDFDocument, StandardFonts, rgb, degrees } = await import('pdf-lib')
  await document.fonts?.ready
  const out = await PDFDocument.load(props.bytes.slice(), { updateMetadata: false })
  const cache = {}
  const font = async (key) => (cache[key] ||= await out.embedFont(StandardFonts[key]))
  const K = 4 // raster pixels per point for non-Latin text

  /** Writes text at a baseline, shrinking it to maxW; falls back to an image for non-WinAnsi text. */
  async function write(pg, text, { x, y, size, maxW, info, color, rtl }) {
    try {
      const f = await font(stdKey(info))
      let s = size
      const tw = f.widthOfTextAtSize(text, s)
      if (tw > maxW) s = Math.max(3, (s * maxW) / tw)
      const w = f.widthOfTextAtSize(text, s)
      pg.drawText(text, { x: rtl ? x + maxW - w : x, y, size: s, font: f, color: rgbOf(color, rgb) })
    } catch {
      const c = document.createElement('canvas')
      const g = c.getContext('2d')
      const css = `${info.italic ? 'italic ' : ''}${info.bold ? 700 : 400} ${size * K}px ${CSS_FAM[info.fam]}`
      g.font = css
      const tw = g.measureText(text).width
      const scale = Math.min(1, (maxW * K) / tw)
      c.width = Math.max(2, Math.ceil(tw * scale) + 4)
      c.height = Math.ceil(size * K * 1.35)
      g.font = css
      g.fillStyle = color
      g.textBaseline = 'alphabetic'
      g.direction = /[֐-ࣿ]/.test(text) ? 'rtl' : 'ltr'
      g.textAlign = 'left'
      g.setTransform(scale, 0, 0, 1, 2, 0)
      g.fillText(text, 0, size * K * 1.02)
      const png = await out.embedPng(c.toDataURL('image/png'))
      const w = c.width / K
      pg.drawImage(png, { x: rtl ? x + maxW - w : x, y: y - size * 0.33, width: w, height: c.height / K })
    }
  }

  const outPages = out.getPages()
  for (let i = 0; i < outPages.length; i++) {
    const pg = outPages[i]
    const info = pages.value[i]
    for (const w of whiteouts.value.filter((x) => x.page === i)) pg.drawRectangle({ x: w.x, y: w.y, width: w.w, height: w.h, color: rgb(1, 1, 1) })
    for (const run of info.items.filter((r) => r.key in edits)) {
      const pad = run.size * 0.12
      pg.drawRectangle({ x: run.x - pad, y: run.y - run.size * 0.27, width: run.w + pad * 2, height: run.size * 1.2, color: rgbOf(run.bg, rgb) })
      const text = edits[run.key].trim()
      if (text) {
        const rtl = run.dir === 'rtl'
        const mw = freeWidth(run, info)
        // RTL text keeps its right edge and grows to the left
        await write(pg, text, { x: rtl ? run.x + run.w - mw : run.x, y: run.y, size: run.size, maxW: mw, info: fontInfo(run), color: run.ink, rtl })
      }
    }
    for (const a of added.value.filter((x) => x.page === i && x.text.trim())) {
      await write(pg, a.text.trim(), { x: a.x, y: a.y, size: a.size, maxW: Math.max(20, info.w - a.x - 8), info: { fam: 'Helvetica', bold: a.bold, italic: false }, color: a.color, rtl: false })
    }
    if (props.official) {
      const { width: W, height: H } = pg.getSize()
      const f = await font('HelveticaBold')
      const label = 'EDITED COPY - NOT AN OFFICIAL DOCUMENT'
      const size = W * 0.04
      const tw = f.widthOfTextAtSize(label, size)
      const ang = Math.atan2(H, W)
      pg.drawText(label, { x: W / 2 - (Math.cos(ang) * tw) / 2, y: H / 2 - (Math.sin(ang) * tw) / 2, size, font: f, color: rgb(0.8, 0.1, 0.1), opacity: 0.2, rotate: degrees((ang * 180) / Math.PI) })
      pg.drawRectangle({ x: 0, y: 0, width: W, height: 16, color: rgb(0.8, 0.1, 0.1), opacity: 0.9 })
      const foot = 'EDITED COPY - NOT AN OFFICIAL DOCUMENT - the issuing authority\'s original is the only valid version'
      pg.drawText(foot, { x: (W - (await font('Helvetica')).widthOfTextAtSize(foot, 7)) / 2, y: 5, size: 7, font: await font('Helvetica'), color: rgb(1, 1, 1) })
    }
  }
  return out.save()
}

/* ── preview & save ── */
const preview = ref(null) // { url, bytes }
const building = ref(false)
async function openPreview() {
  document.activeElement?.blur?.()
  building.value = true
  try {
    const bytes = await build()
    preview.value = { bytes, url: URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })) }
  } catch (e) {
    console.warn('[editor build]', e)
    toast(t('editor.buildError'), 'error', 6000)
  } finally {
    building.value = false
  }
}
function closePreview() {
  if (preview.value) URL.revokeObjectURL(preview.value.url)
  preview.value = null
}
function confirmSave() { emit('save', preview.value.bytes) }
function downloadPreview() { emit('download', preview.value.bytes) }
defineExpose({ closePreview, changeCount })

/** sets a contenteditable's text once, when it mounts, so typing is never re-rendered under the caret */
const vInit = { mounted: (el, b) => { el.textContent = b.value } }

/* ── lifecycle ── */
watch(() => props.bytes, () => {
  restore(JSON.stringify({ edits: {}, added: [], whiteouts: [] }))
  undoStack.length = 0; redoStack.length = 0; canUndo.value = false; canRedo.value = false
  closePreview()
  page.value = 1
  load()
})
let ro
onMounted(() => {
  load()
  document.addEventListener('keydown', onKey)
  let lastW = 0
  ro = new ResizeObserver(([en]) => {
    const w = Math.round(en.contentRect.width)
    if (lastW && Math.abs(w - lastW) > 60 && status.value === 'ready') fit()
    lastW = w
  })
  if (stage.value) ro.observe(stage.value)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  ro?.disconnect()
  renderTask?.cancel()
  clearTimeout(renderTimer)
  closePreview()
  doc.value?.destroy()
})
</script>

<template>
  <div class="pe">
    <!-- toolbar -->
    <div class="pe-bar" role="toolbar" :aria-label="$t('editor.toolbar')">
      <div class="pv-group">
        <button class="pv-btn primary" type="button" :disabled="status !== 'ready' || !changeCount || building || saving" @click="openPreview">
          <span v-if="building || saving" class="spin" aria-hidden="true"></span><i v-else class="bi bi-floppy"></i><span class="lbl-txt">{{ $t('viewer.save') }}</span>
        </button>
        <button class="pv-btn" type="button" :disabled="!canUndo" :title="$t('viewer.undo') + ' (Ctrl+Z)'" :aria-label="$t('viewer.undo')" @click="undo"><i class="bi bi-arrow-counterclockwise"></i></button>
        <button class="pv-btn" type="button" :disabled="!canRedo" :title="$t('editor.redo') + ' (Ctrl+Y)'" :aria-label="$t('editor.redo')" @click="redo"><i class="bi bi-arrow-clockwise"></i></button>
        <button class="pv-btn" type="button" :disabled="!changeCount" :title="$t('editor.reset')" @click="resetAll"><i class="bi bi-x-circle"></i><span class="lbl-txt">{{ $t('editor.reset') }}</span></button>
      </div>
      <div class="pv-group" role="radiogroup" :aria-label="$t('editor.tools')">
        <button class="pv-btn" type="button" role="radio" :aria-checked="tool === 'edit'" :class="{ on: tool === 'edit' }" :disabled="scanned" :title="$t('editor.toolEdit')" @click="tool = 'edit'"><i class="bi bi-cursor-text"></i><span class="lbl-txt">{{ $t('editor.toolEdit') }}</span></button>
        <button class="pv-btn" type="button" role="radio" :aria-checked="tool === 'add'" :class="{ on: tool === 'add' }" :title="$t('viewer.toolText')" @click="tool = 'add'"><i class="bi bi-fonts"></i><span class="lbl-txt">{{ $t('viewer.toolText') }}</span></button>
        <button class="pv-btn" type="button" role="radio" :aria-checked="tool === 'whiteout'" :class="{ on: tool === 'whiteout' }" :title="$t('editor.toolWhiteout')" @click="tool = 'whiteout'"><i class="bi bi-eraser"></i><span class="lbl-txt">{{ $t('editor.toolWhiteout') }}</span></button>
        <button v-if="selDeletable" class="pv-btn" type="button" :title="$t('viewer.delete')" :aria-label="$t('viewer.delete')" @click="removeSelected"><i class="bi bi-trash3"></i></button>
      </div>
      <div class="pv-group">
        <button class="pv-btn" type="button" :title="$t('viewer.zoomOut')" :aria-label="$t('viewer.zoomOut')" :disabled="status !== 'ready'" @click="setZoom(zoom / 1.2)"><i class="bi bi-zoom-out"></i></button>
        <span class="pv-zoom" aria-live="polite">{{ pct }}</span>
        <button class="pv-btn" type="button" :title="$t('viewer.zoomIn')" :aria-label="$t('viewer.zoomIn')" :disabled="status !== 'ready'" @click="setZoom(zoom * 1.2)"><i class="bi bi-zoom-in"></i></button>
        <button class="pv-btn" type="button" :title="$t('viewer.fit')" :aria-label="$t('viewer.fit')" :disabled="status !== 'ready'" @click="fit"><i class="bi bi-arrows-expand-vertical"></i></button>
      </div>
      <div class="pv-group">
        <button class="pv-btn" type="button" :aria-label="$t('viewer.prev')" :title="$t('viewer.prev')" :disabled="page <= 1" @click="go(page - 1)"><i class="bi bi-chevron-left"></i></button>
        <span class="pv-page-ind">
          <input v-model="pageInput" type="number" min="1" :max="total || 1" :aria-label="$t('viewer.pageInput')" @change="go(+pageInput)" @keydown.enter="go(+pageInput)" />
          <span>{{ $t('viewer.ofTotal', { total: total || 1 }) }}</span>
        </span>
        <button class="pv-btn" type="button" :aria-label="$t('viewer.next')" :title="$t('viewer.next')" :disabled="page >= total" @click="go(page + 1)"><i class="bi bi-chevron-right"></i></button>
      </div>
      <span class="pv-spacer"></span>
      <div class="pv-group">
        <button class="pv-btn ghost" type="button" :disabled="status !== 'ready' || building" @click="openPreview"><i class="bi bi-eye"></i><span class="lbl-txt">{{ $t('editor.preview') }}</span></button>
        <button class="pv-btn ghost" type="button" :title="$t('viewer.download')" @click="emit('download', null)"><i class="bi bi-download"></i><span class="lbl-txt">{{ $t('viewer.download') }}</span></button>
      </div>
    </div>

    <div v-if="tool === 'add' || added.some((a) => a.id === sel)" class="pv-editbar">
      <span class="lbl"><i class="bi bi-fonts"></i> {{ $t('viewer.toolText') }}</span>
      <label class="pe-opt">{{ $t('viewer.size') }}
        <select :value="opts.size" @change="setOpt('size', +$event.target.value)"><option v-for="s in [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36]" :key="s" :value="s">{{ s }} pt</option></select>
      </label>
      <button class="pv-btn" type="button" :class="{ on: opts.bold }" :aria-pressed="opts.bold" :title="$t('editor.bold')" :aria-label="$t('editor.bold')" @click="setOpt('bold', !opts.bold)"><i class="bi bi-type-bold"></i></button>
      <label class="pe-opt">{{ $t('viewer.color') }} <input type="color" :value="opts.color" @change="setOpt('color', $event.target.value)" /></label>
      <span class="pv-hint-inline">{{ $t('editor.addHint') }}</span>
    </div>

    <div class="pe-status">
      <span class="pe-chip" :class="{ on: changeCount }"><i class="bi bi-pencil"></i> {{ $t('editor.changes', { n: changeCount }) }}</span>
      <span v-if="!scanned && tool === 'edit'" class="pe-tip"><i class="bi bi-info-circle"></i> {{ $t('editor.editHint') }}</span>
      <span v-if="tool === 'whiteout'" class="pe-tip"><i class="bi bi-info-circle"></i> {{ $t('editor.whiteoutHint') }}</span>
    </div>
    <p v-if="scanned" class="pe-banner warn" role="status"><i class="bi bi-image"></i> {{ $t('editor.scanned') }}</p>
    <p v-if="official" class="pe-banner" role="note"><i class="bi bi-bank"></i> {{ $t('editor.officialNote') }}</p>

    <!-- page -->
    <div ref="stage" class="pe-stage">
      <div v-if="status === 'loading'" aria-busy="true">
        <div class="pv-skel"><i class="h"></i><i class="w85"></i><i class="w70"></i><i></i><i class="w50"></i><i class="w85"></i><i></i></div>
        <p class="pv-loading-label">{{ $t('viewer.loading') }}</p>
      </div>
      <div v-else-if="status === 'error'" class="pv-state" role="alert">
        <i class="bi bi-exclamation-octagon"></i><h3>{{ $t('viewer.errorTitle') }}</h3><p>{{ $t('editor.loadError') }}</p>
        <div class="btn-row"><button class="btn btn-primary btn-sm" type="button" @click="load">{{ $t('viewer.retry') }}</button></div>
      </div>
      <div v-else-if="cur" class="pv-page pe-page" :style="{ width: cur.w * S + 'px', height: cur.h * S + 'px' }">
        <canvas ref="canvas" :aria-label="$t('viewer.pageAlt', { page })" role="img"></canvas>
        <div class="pe-layer" :class="'tool-' + tool" @pointerdown="layerDown" @pointermove="layerMove" @pointerup="layerUp" @pointercancel="layerUp">
          <template v-if="!scanned">
            <span v-for="run in cur.items" :key="run.key + '-' + rev" v-init="runText(run)" class="pe-run" :class="{ edited: run.key in edits, locked: tool !== 'edit' }" :style="runStyle(run)" :dir="run.dir === 'rtl' ? 'rtl' : 'ltr'" :contenteditable="tool === 'edit' ? 'true' : 'false'" spellcheck="false" :title="run.str" @focus="runFocus" @input="runInput(run, $event)" @blur="runBlur" @keydown.enter.prevent="$event.target.blur()" @paste="plainPaste"></span>
          </template>
          <div v-for="w in whiteouts.filter((x) => x.page === page - 1)" :key="w.id + '-' + rev" class="pe-wo" :class="{ sel: sel === w.id }" :style="woStyle(w)" @pointerdown.stop="sel = w.id"></div>
          <span v-for="a in added.filter((x) => x.page === page - 1)" :key="a.id + '-' + rev" v-init="a.text" class="pe-add" :class="{ sel: sel === a.id }" :data-add="a.id" :data-ph="$t('viewer.textPh')" :style="addStyle(a)" contenteditable="true" spellcheck="false" @pointerdown.stop @focus="addFocus(a)" @input="addInput(a, $event)" @blur="addBlur(a)" @keydown.enter.prevent="$event.target.blur()" @paste="plainPaste"></span>
          <div v-if="dragStyle" class="pe-wo drawing" :style="dragStyle"></div>
        </div>
      </div>
    </div>

    <!-- preview -->
    <Teleport to="body">
      <div v-if="preview" class="pe-modal" role="dialog" aria-modal="true" :aria-label="$t('editor.previewTitle')">
        <div class="pe-modal-card">
          <div class="pe-modal-head">
            <div><h2>{{ $t('editor.previewTitle') }}</h2><p>{{ $t('editor.previewSub', { n: changeCount }) }}</p></div>
            <div class="btn-row">
              <button type="button" class="btn btn-outline btn-sm" @click="closePreview"><i class="bi bi-arrow-left"></i> {{ $t('editor.back') }}</button>
              <button type="button" class="btn btn-outline btn-sm" @click="downloadPreview"><i class="bi bi-download"></i> {{ $t('editor.downloadPreview') }}</button>
              <button type="button" class="btn btn-primary btn-sm" :disabled="saving" @click="confirmSave"><span v-if="saving" class="spin" aria-hidden="true"></span><i v-else class="bi bi-check2"></i> {{ $t('editor.confirmSave') }}</button>
            </div>
          </div>
          <PdfViewer :key="preview.url" :src="preview.url" :file-name="fileName" :annotate="false" />
        </div>
      </div>
    </Teleport>
  </div>
</template>
