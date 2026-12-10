<script setup>
// Embedded PDF viewer (PDF.js) with zoom, paging, fullscreen, download and an
// annotation mode. Annotated copies are flattened with pdf-lib and always carry an
// "ANNOTATED COPY — NOT AN OFFICIAL DOCUMENT" watermark; the original file is never changed.
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import * as pdfjsLib from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

const props = defineProps({
  src: { type: String, required: true },
  fileName: { type: String, default: 'document.pdf' },
  /** show the Edit (annotate) tools */
  annotate: { type: Boolean, default: true }
})
const { t } = useI18n()

const PX = 96 / 72 // PDF points → CSS px at 100 %
const MIN = 0.25
const MAX = 4
const COLORS = { red: '#d32f2f', blue: '#1d4ed8', green: '#15803d' }
const SIZES = { s: 10, m: 14, l: 20 } // points

const root = ref(null)
const stage = ref(null)
const status = ref('loading') // loading | ready | error
const bytes = shallowRef(null)
const doc = shallowRef(null)
const pages = ref([]) // { num, w, h } in points
const scale = ref(1)
const current = ref(1)
const pageInput = ref(1)
const full = ref(false)
const menu = ref(false)
const toast = ref('')
let toastTimer = 0
const canvases = []
const tasks = []
let renderTimer = 0

const total = computed(() => pages.value.length)
const pct = computed(() => Math.round(scale.value * 100) + '%')

/* ── loading ── */
async function load() {
  status.value = 'loading'
  try {
    const res = await fetch(props.src)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    bytes.value = new Uint8Array(await res.arrayBuffer())
    // pdf.js transfers the buffer it is given, so hand it a copy
    doc.value = await pdfjsLib.getDocument({ data: bytes.value.slice() }).promise
    const list = []
    for (let n = 1; n <= doc.value.numPages; n++) {
      const p = await doc.value.getPage(n)
      const v = p.getViewport({ scale: 1 })
      list.push({ num: n, w: v.width, h: v.height })
    }
    pages.value = list
    status.value = 'ready'
    await nextTick()
    fit()
    renderAll()
  } catch (e) {
    console.warn('[pdf]', e)
    status.value = 'error'
  }
}

async function renderPage(i) {
  const c = canvases[i]
  if (!c || !doc.value) return
  tasks[i]?.cancel()
  const page = await doc.value.getPage(i + 1)
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
  const vp = page.getViewport({ scale: scale.value * PX * dpr })
  c.width = Math.floor(vp.width)
  c.height = Math.floor(vp.height)
  const task = page.render({ canvasContext: c.getContext('2d'), viewport: vp })
  tasks[i] = task
  try { await task.promise } catch (e) { if (e?.name !== 'RenderingCancelledException') console.warn(e) }
}
function renderAll() { pages.value.forEach((_, i) => renderPage(i)) }
function scheduleRender() { clearTimeout(renderTimer); renderTimer = setTimeout(renderAll, 140) }

/* ── zoom ── */
function setScale(s, anchor) {
  const el = stage.value
  const next = Math.min(MAX, Math.max(MIN, +s.toFixed(3)))
  if (!el || next === scale.value) return
  const ratio = next / scale.value
  const ax = anchor?.x ?? el.clientWidth / 2
  const ay = anchor?.y ?? el.clientHeight / 2
  const sx = el.scrollLeft + ax
  const sy = el.scrollTop + ay
  scale.value = next
  nextTick(() => {
    el.scrollLeft = sx * ratio - ax
    el.scrollTop = sy * ratio - ay
  })
  scheduleRender()
}
const zoomIn = () => setScale(scale.value * 1.2)
const zoomOut = () => setScale(scale.value / 1.2)
const reset = () => setScale(1)
function fit() {
  const el = stage.value
  if (!el || !pages.value.length) return
  const pad = parseFloat(getComputedStyle(el).paddingLeft) * 2
  const w = Math.max(...pages.value.map((p) => p.w)) * PX
  scale.value = Math.min(MAX, Math.max(MIN, (el.clientWidth - pad) / w))
  scheduleRender()
}

function onWheel(e) {
  if (!e.ctrlKey && !e.metaKey) return
  e.preventDefault()
  const r = stage.value.getBoundingClientRect()
  setScale(scale.value * (e.deltaY < 0 ? 1.1 : 1 / 1.1), { x: e.clientX - r.left, y: e.clientY - r.top })
}

// two-finger pinch on touch screens
const touches = new Map()
let pinch = null
function stageDown(e) {
  if (e.pointerType !== 'touch') return
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (touches.size === 2) {
    const [a, b] = [...touches.values()]
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: scale.value }
  }
}
function stageMove(e) {
  if (!touches.has(e.pointerId)) return
  touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (pinch && touches.size === 2) {
    const [a, b] = [...touches.values()]
    const r = stage.value.getBoundingClientRect()
    setScale(pinch.s * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.d), { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top })
  }
}
function stageUp(e) { touches.delete(e.pointerId); if (touches.size < 2) pinch = null }

/* ── paging ── */
function onScroll() {
  const el = stage.value
  if (!el) return
  const mid = el.scrollTop + el.clientHeight / 3
  let n = 1
  el.querySelectorAll('.pv-page').forEach((p, i) => { if (p.offsetTop <= mid) n = i + 1 })
  current.value = n
}
watch(current, (n) => { pageInput.value = n })
function go(n) {
  const el = stage.value
  const p = el?.querySelectorAll('.pv-page')[Math.min(total.value, Math.max(1, n)) - 1]
  if (!p) return
  el.scrollTo({ top: p.offsetTop - 16, behavior: 'smooth' })
  current.value = Math.min(total.value, Math.max(1, n))
}
function onPageInput() { go(parseInt(pageInput.value, 10) || current.value) }

/* ── fullscreen ── */
async function toggleFull() {
  const el = root.value
  if (document.fullscreenElement) { await document.exitFullscreen(); return }
  if (full.value) { full.value = false; return }
  if (el.requestFullscreen) {
    try { await el.requestFullscreen(); return } catch { /* fall back to a fixed overlay */ }
  }
  full.value = true
}
function onFsChange() { full.value = document.fullscreenElement === root.value; nextTick(fit) }

/* ── toast ── */
function say(msg) { toast.value = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => (toast.value = ''), 3200) }

/* ── downloads ── */
function saveBlob(data, name) {
  const url = URL.createObjectURL(new Blob([data], { type: 'application/pdf' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
function downloadOriginal() { menu.value = false; if (bytes.value) saveBlob(bytes.value, props.fileName) }

/* ── annotations ── */
const editing = ref(false)
const tool = ref('text') // select | text | highlight
const color = ref('red')
const size = ref('m')
const anns = ref([]) // { id, type: 'text'|'hl', page, x, y, w, h, text, color, size }
const sel = ref(null)
const rev = ref(0)
const history = []
let snapshot = '[]'
let uid = 0
const busy = ref(false)
const drag = ref(null) // live highlight rectangle

const snap = () => JSON.stringify(anns.value)
function commit() { history.push(snap()); if (history.length > 80) history.shift() }
function restore(json) { anns.value = JSON.parse(json); sel.value = null; rev.value++ }

function startEdit() { snapshot = snap(); history.length = 0; editing.value = true; tool.value = 'text'; menu.value = false }
function cancelEdit() { restore(snapshot); editing.value = false }
function undo() { if (history.length) restore(history.pop()) }
function del() {
  if (!sel.value) return
  commit()
  anns.value = anns.value.filter((a) => a.id !== sel.value)
  sel.value = null
}
const hasAnns = computed(() => anns.value.some((a) => a.type === 'hl' || a.text.trim()))

function point(e, el) {
  const r = el.getBoundingClientRect()
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, r }
}

let move = null
function layerDown(e, pi) {
  if (!editing.value) return
  const layer = e.currentTarget
  const hit = e.target.closest('[data-id]')
  if (hit) {
    sel.value = hit.dataset.id
    if (tool.value === 'select' || hit.classList.contains('pv-hl')) {
      if (hit.classList.contains('pv-tx') && tool.value !== 'select') return // let the caret land
      e.preventDefault()
      const a = anns.value.find((x) => x.id === hit.dataset.id)
      const p = point(e, layer)
      move = { a, ox: p.x - a.x, oy: p.y - a.y, moved: false, before: snap() }
      layer.setPointerCapture(e.pointerId)
    }
    return
  }
  sel.value = null
  const p = point(e, layer)
  if (tool.value === 'text') {
    e.preventDefault()
    commit()
    const id = 'a' + ++uid
    anns.value.push({ id, type: 'text', page: pi, x: p.x, y: p.y - (SIZES[size.value] * 0.7) / pages.value[pi].h, w: 0, h: 0, text: '', color: color.value, size: SIZES[size.value] / pages.value[pi].w })
    sel.value = id
    nextTick(() => layer.querySelector(`[data-id="${id}"]`)?.focus())
  } else if (tool.value === 'highlight') {
    e.preventDefault()
    drag.value = { page: pi, x0: p.x, y0: p.y, x: p.x, y: p.y, w: 0, h: 0 }
    layer.setPointerCapture(e.pointerId)
  }
}
function layerMove(e) {
  if (move) {
    const p = point(e, e.currentTarget)
    move.a.x = Math.min(0.98, Math.max(0, p.x - move.ox))
    move.a.y = Math.min(0.98, Math.max(0, p.y - move.oy))
    move.moved = true
  } else if (drag.value) {
    const p = point(e, e.currentTarget)
    const d = drag.value
    d.x = Math.max(0, Math.min(d.x0, p.x))
    d.y = Math.max(0, Math.min(d.y0, p.y))
    d.w = Math.min(1, Math.max(d.x0, p.x)) - d.x
    d.h = Math.min(1, Math.max(d.y0, p.y)) - d.y
  }
}
function layerUp() {
  if (move) {
    if (move.moved) { history.push(move.before) }
    move = null
  }
  const d = drag.value
  if (d) {
    drag.value = null
    if (d.w > 0.01 && d.h > 0.005) {
      commit()
      const id = 'a' + ++uid
      anns.value.push({ id, type: 'hl', page: d.page, x: d.x, y: d.y, w: d.w, h: d.h, text: '', color: color.value, size: 0 })
      sel.value = id
    }
  }
}
let textBefore = null
function txFocus(a) { sel.value = a.id; textBefore = snap() }
function txInput(a, e) { a.text = e.target.innerText.replace(/\n$/, '') }
function txBlur(a) {
  if (textBefore && JSON.parse(textBefore).find((x) => x.id === a.id)?.text !== a.text) history.push(textBefore)
  textBefore = null
}
const vInit = { mounted: (el, b) => { el.textContent = b.value } }

function onKey(e) {
  if (e.key === 'Escape' && full.value && !document.fullscreenElement) full.value = false
  if (!editing.value) return
  const typing = document.activeElement?.isContentEditable || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); undo() }
  if ((e.key === 'Delete' || e.key === 'Backspace') && sel.value && !typing) { e.preventDefault(); del() }
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}
const annStyle = (a, p) => a.type === 'hl'
  ? { left: a.x * 100 + '%', top: a.y * 100 + '%', width: a.w * 100 + '%', height: a.h * 100 + '%', background: hexA(COLORS[a.color], 0.28) }
  : { left: a.x * 100 + '%', top: a.y * 100 + '%', color: COLORS[a.color], fontSize: a.size * p.w * PX * scale.value + 'px' }

/* flatten annotations + watermark into a new PDF */
async function buildAnnotated() {
  const { PDFDocument } = await import('pdf-lib')
  const out = await PDFDocument.load(bytes.value.slice())
  const K = 3 // overlay pixels per point
  await document.fonts?.ready
  const pdfPages = out.getPages()
  for (let i = 0; i < pdfPages.length; i++) {
    const pg = pdfPages[i]
    const { width: W, height: H } = pg.getSize()
    const c = document.createElement('canvas')
    c.width = Math.round(W * K)
    c.height = Math.round(H * K)
    const g = c.getContext('2d')
    g.scale(K, K)
    for (const a of anns.value.filter((x) => x.page === i)) {
      if (a.type === 'hl') {
        g.fillStyle = hexA(COLORS[a.color], 0.28)
        g.fillRect(a.x * W, a.y * H, a.w * W, a.h * H)
      } else if (a.text.trim()) {
        const fs = a.size * W
        g.font = `600 ${fs}px Geist, Tajawal, "Segoe UI", sans-serif`
        g.fillStyle = COLORS[a.color]
        g.textBaseline = 'top'
        g.textAlign = 'left'
        a.text.split('\n').forEach((line, k) => {
          g.direction = /[؀-ۿ]/.test(line) ? 'rtl' : 'ltr'
          g.fillText(line, a.x * W + fs * 0.25, a.y * H + fs * 0.12 + k * fs * 1.25 + fs * 0.05)
        })
      }
    }
    // watermark: diagonal band + footer line, both languages
    g.save()
    g.translate(W / 2, H / 2)
    g.rotate(-Math.atan2(H, W))
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.direction = 'ltr'
    g.fillStyle = 'rgba(200, 30, 30, 0.16)'
    g.font = `700 ${W * 0.042}px Geist, "Segoe UI", sans-serif`
    g.fillText(t('viewer.watermark'), 0, -W * 0.03)
    g.direction = 'rtl'
    g.font = `700 ${W * 0.042}px Tajawal, "Segoe UI", sans-serif`
    g.fillText(t('viewer.watermarkAr'), 0, W * 0.03)
    g.restore()
    g.fillStyle = 'rgba(200, 30, 30, 0.85)'
    g.fillRect(0, H - 16, W, 16)
    g.fillStyle = '#fff'
    g.font = `700 7.5px Geist, Tajawal, "Segoe UI", sans-serif`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.direction = 'ltr'
    g.fillText(`${t('viewer.watermark')}  ·  ${t('viewer.watermarkAr')}`, W / 2, H - 8)
    const png = await out.embedPng(c.toDataURL('image/png'))
    pg.drawImage(png, { x: 0, y: 0, width: W, height: H })
  }
  return out.save()
}
async function downloadAnnotated() {
  menu.value = false
  busy.value = true
  say(t('viewer.saving'))
  try {
    const data = await buildAnnotated()
    saveBlob(data, props.fileName.replace(/\.pdf$/i, '') + '-annotated.pdf')
    say(t('viewer.saved'))
    return true
  } catch (e) {
    console.warn('[pdf-lib]', e)
    say(t('viewer.saveError'))
    return false
  } finally {
    busy.value = false
  }
}
async function save() {
  document.activeElement?.blur?.()
  anns.value = anns.value.filter((a) => a.type === 'hl' || a.text.trim())
  if (!hasAnns.value) { editing.value = false; return }
  if (await downloadAnnotated()) { editing.value = false; sel.value = null }
}

/* ── lifecycle ── */
let ro
function onDocClick(e) { if (menu.value && !e.target.closest('.pv-dd')) menu.value = false }
onMounted(() => {
  load()
  stage.value?.addEventListener('wheel', onWheel, { passive: false })
  document.addEventListener('fullscreenchange', onFsChange)
  document.addEventListener('keydown', onKey)
  document.addEventListener('click', onDocClick)
  let lastW = 0
  ro = new ResizeObserver(([en]) => {
    const w = Math.round(en.contentRect.width)
    if (lastW && Math.abs(w - lastW) > 40 && status.value === 'ready') fit()
    lastW = w
  })
  if (stage.value) ro.observe(stage.value)
})
onBeforeUnmount(() => {
  stage.value?.removeEventListener('wheel', onWheel)
  document.removeEventListener('fullscreenchange', onFsChange)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDocClick)
  ro?.disconnect()
  tasks.forEach((x) => x?.cancel())
  clearTimeout(renderTimer)
  clearTimeout(toastTimer)
  doc.value?.destroy()
})
</script>

<template>
  <div ref="root" class="pv" :class="{ 'is-full': full }" role="region" :aria-label="$t('viewer.title')">
    <div class="pv-bar" role="toolbar" :aria-label="$t('viewer.toolbar')">
      <div class="pv-group">
        <button class="pv-btn" type="button" :title="$t('viewer.prev')" :aria-label="$t('viewer.prev')" :disabled="status !== 'ready' || current <= 1" @click="go(current - 1)"><i class="bi bi-chevron-left"></i></button>
        <span class="pv-page-ind">
          <input v-model="pageInput" type="number" min="1" :max="total || 1" :aria-label="$t('viewer.pageInput')" :disabled="status !== 'ready'" @change="onPageInput" @keydown.enter="onPageInput" />
          <span aria-hidden="true">{{ $t('viewer.ofTotal', { total: total || 1 }) }}</span>
          <span class="sr-only" aria-live="polite">{{ $t('viewer.pageOf', { page: current, total: total || 1 }) }}</span>
        </span>
        <button class="pv-btn" type="button" :title="$t('viewer.next')" :aria-label="$t('viewer.next')" :disabled="status !== 'ready' || current >= total" @click="go(current + 1)"><i class="bi bi-chevron-right"></i></button>
      </div>

      <div class="pv-group">
        <button class="pv-btn" type="button" :title="$t('viewer.zoomOut')" :aria-label="$t('viewer.zoomOut')" :disabled="status !== 'ready' || scale <= MIN" @click="zoomOut"><i class="bi bi-zoom-out"></i></button>
        <span class="pv-zoom" :title="$t('viewer.zoomLevel')" aria-live="polite">{{ pct }}</span>
        <button class="pv-btn" type="button" :title="$t('viewer.zoomIn')" :aria-label="$t('viewer.zoomIn')" :disabled="status !== 'ready' || scale >= MAX" @click="zoomIn"><i class="bi bi-zoom-in"></i></button>
        <button class="pv-btn" type="button" :title="$t('viewer.reset')" :aria-label="$t('viewer.reset')" :disabled="status !== 'ready'" @click="reset"><i class="bi bi-1-square"></i></button>
        <button class="pv-btn" type="button" :title="$t('viewer.fit')" :aria-label="$t('viewer.fit')" :disabled="status !== 'ready'" @click="fit"><i class="bi bi-arrows-expand-vertical"></i></button>
      </div>

      <span class="pv-spacer"></span>

      <div class="pv-group">
        <button v-if="annotate" class="pv-btn" type="button" :class="{ on: editing }" :title="$t('viewer.edit')" :disabled="status !== 'ready'" @click="editing ? cancelEdit() : startEdit()"><i class="bi bi-pencil-square"></i><span class="lbl-txt">{{ $t('viewer.edit') }}</span></button>
        <div class="pv-dd">
          <button class="pv-btn primary" type="button" :aria-expanded="menu" aria-haspopup="menu" :disabled="status !== 'ready' || busy" @click.stop="menu = !menu"><i class="bi bi-download"></i><span class="lbl-txt">{{ $t('viewer.download') }}</span></button>
          <div v-if="menu" class="pv-menu" role="menu">
            <button type="button" role="menuitem" @click="downloadOriginal"><i class="bi bi-file-earmark-pdf"></i><span>{{ $t('viewer.downloadOriginal') }}<small>{{ fileName }}</small></span></button>
            <button type="button" role="menuitem" :disabled="!hasAnns" @click="downloadAnnotated"><i class="bi bi-file-earmark-richtext"></i><span>{{ $t('viewer.downloadAnnotated') }}<small>{{ $t('viewer.annotated') }}</small></span></button>
          </div>
        </div>
        <button class="pv-btn" type="button" :title="full ? $t('viewer.exitFullscreen') : $t('viewer.fullscreen')" :aria-label="full ? $t('viewer.exitFullscreen') : $t('viewer.fullscreen')" @click="toggleFull"><i class="bi" :class="full ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'"></i></button>
      </div>
    </div>

    <template v-if="editing">
      <div class="pv-editbar" role="toolbar" :aria-label="$t('viewer.editMode')">
        <span class="lbl"><i class="bi bi-pencil-square"></i> {{ $t('viewer.editMode') }}</span>
        <div class="pv-group">
          <button class="pv-btn" type="button" :class="{ on: tool === 'select' }" :title="$t('viewer.toolSelect')" :aria-pressed="tool === 'select'" @click="tool = 'select'"><i class="bi bi-cursor"></i><span class="lbl-txt">{{ $t('viewer.toolSelect') }}</span></button>
          <button class="pv-btn" type="button" :class="{ on: tool === 'text' }" :title="$t('viewer.toolText')" :aria-pressed="tool === 'text'" @click="tool = 'text'"><i class="bi bi-fonts"></i><span class="lbl-txt">{{ $t('viewer.toolText') }}</span></button>
          <button class="pv-btn" type="button" :class="{ on: tool === 'highlight' }" :title="$t('viewer.toolHighlight')" :aria-pressed="tool === 'highlight'" @click="tool = 'highlight'"><i class="bi bi-highlighter"></i><span class="lbl-txt">{{ $t('viewer.toolHighlight') }}</span></button>
        </div>
        <div class="pv-group" role="radiogroup" :aria-label="$t('viewer.color')">
          <button v-for="(hex, k) in COLORS" :key="k" type="button" class="pv-swatch" :class="{ on: color === k }" :style="{ background: hex }" role="radio" :aria-checked="color === k" :title="$t('viewer.colors.' + k)" :aria-label="$t('viewer.colors.' + k)" @click="color = k"></button>
        </div>
        <select v-model="size" :aria-label="$t('viewer.size')" :title="$t('viewer.size')">
          <option v-for="(v, k) in SIZES" :key="k" :value="k">{{ $t('viewer.sizes.' + k) }}</option>
        </select>
        <div class="pv-group">
          <button class="pv-btn" type="button" :title="$t('viewer.delete')" :aria-label="$t('viewer.delete')" :disabled="!sel" @click="del"><i class="bi bi-trash3"></i></button>
          <button class="pv-btn" type="button" :title="$t('viewer.undo')" :aria-label="$t('viewer.undo')" @click="undo"><i class="bi bi-arrow-counterclockwise"></i></button>
        </div>
        <span class="pv-spacer"></span>
        <div class="pv-group">
          <button class="pv-btn ghost" type="button" @click="cancelEdit"><i class="bi bi-x-lg"></i><span class="lbl-txt">{{ $t('viewer.cancel') }}</span></button>
          <button class="pv-btn primary" type="button" :disabled="busy" @click="save"><i class="bi bi-check2"></i>{{ $t('viewer.save') }}</button>
        </div>
      </div>
      <p class="pv-hint"><i class="bi bi-info-circle"></i>{{ $t('viewer.editHint') }}</p>
    </template>

    <div ref="stage" class="pv-stage" @scroll.passive="onScroll" @pointerdown="stageDown" @pointermove="stageMove" @pointerup="stageUp" @pointercancel="stageUp">
      <div v-if="status === 'loading'" aria-busy="true">
        <div class="pv-skel"><i class="h"></i><i class="w85"></i><i class="w70"></i><i></i><i class="w50"></i><i class="w85"></i><i></i><i class="w70"></i><i class="w50"></i></div>
        <p class="pv-loading-label">{{ $t('viewer.loading') }}</p>
      </div>
      <div v-else-if="status === 'error'" class="pv-state" role="alert">
        <i class="bi bi-exclamation-octagon"></i>
        <h3>{{ $t('viewer.errorTitle') }}</h3>
        <p>{{ $t('viewer.errorText') }}</p>
        <div class="btn-row">
          <button class="btn btn-primary btn-sm" type="button" @click="load"><i class="bi bi-arrow-clockwise"></i> {{ $t('viewer.retry') }}</button>
          <a class="btn btn-outline btn-sm" :href="src" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> {{ $t('viewer.openDirect') }}</a>
        </div>
      </div>
      <template v-else>
        <div v-for="(p, i) in pages" :key="p.num" class="pv-page" :style="{ width: p.w * PX * scale + 'px', height: p.h * PX * scale + 'px' }">
          <canvas :ref="(el) => (canvases[i] = el)" role="img" :aria-label="$t('viewer.pageAlt', { page: p.num })"></canvas>
          <div class="pv-layer" :class="editing ? ['editing', 'tool-' + tool] : 'view'" @pointerdown="layerDown($event, i)" @pointermove="layerMove" @pointerup="layerUp" @pointercancel="layerUp">
            <template v-for="a in anns" :key="a.id + '-' + rev">
              <div v-if="a.page === i && a.type === 'hl'" class="pv-hl" :class="{ sel: editing && sel === a.id }" :data-id="a.id" :style="annStyle(a, p)"></div>
              <div v-else-if="a.page === i" v-init="a.text" class="pv-tx" :class="{ sel: editing && sel === a.id }" :data-id="a.id" :data-ph="$t('viewer.textPh')" :style="annStyle(a, p)" :contenteditable="editing && tool !== 'select' ? 'true' : 'false'" spellcheck="false" @focus="txFocus(a)" @input="txInput(a, $event)" @blur="txBlur(a)"></div>
            </template>
            <div v-if="drag && drag.page === i" class="pv-drag" :style="{ left: drag.x * 100 + '%', top: drag.y * 100 + '%', width: drag.w * 100 + '%', height: drag.h * 100 + '%' }"></div>
          </div>
        </div>
      </template>
    </div>

    <div v-if="toast" class="pv-toast" role="status">{{ toast }}</div>
  </div>
</template>
