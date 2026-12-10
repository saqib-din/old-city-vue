// Old City API + production web server.
//   npm run server        → API on http://localhost:8787 (Vite proxies /api in dev)
//   npm start             → build the site, then serve dist/ and the API together
import express from 'express'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as store from './store.js'
import { login, requireAdmin, limiter, configured } from './auth.js'
import { renderLicensePdf, FIELDS, REQUIRED, encodable } from './template.js'
import { license as official, licensePdf } from '../src/data/license.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.env.PORT) || 8787
const MAX_PDF = 25 * 1024 * 1024

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', process.env.TRUST_PROXY === '1')
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' })
  next()
})
const json = express.json({ limit: '64kb' })
const pdfBody = express.raw({ type: 'application/pdf', limit: MAX_PDF })
const api = express.Router()
app.use('/api', api)

/* ── helpers ─────────────────────────────────────────── */
const now = () => new Date().toISOString()
const find = (id) => store.data().licenses.find((l) => l.id === Number(id))
const isPdf = (buf) => Buffer.isBuffer(buf) && buf.length > 64 && buf.subarray(0, 5).toString() === '%PDF-'
const str = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
function audit(db, req, action, licenseId, details = '') {
  db.audit.unshift({ id: db.audit.length ? db.audit[0].id + 1 : 1, at: now(), user: req.user || 'public', ip: req.ip, action, licenseId, details })
  if (db.audit.length > 5000) db.audit.length = 5000
}
const view = (l) => ({ ...l, pdfUrl: `/api/licenses/${l.id}/pdf?v=${l.version}` })

/** Back up the current PDF as v{version}, write the new bytes, bump the version. */
async function replacePdf(lic, bytes, req, note) {
  await store.copy(store.currentPdf(lic.id), store.versionPdf(lic.id, lic.version))
  lic.versions.unshift({ v: lic.version, at: now(), by: req.user, note, size: fs.statSync(store.versionPdf(lic.id, lic.version)).size })
  await store.writePdf(store.currentPdf(lic.id), bytes)
  lic.version += 1
  lic.updatedAt = now()
  lic.updatedBy = req.user
}

function cleanData(body) {
  const d = {}
  for (const [k] of FIELDS) d[k] = str(body?.[k], k === 'notes' || k === 'activities' || k === 'address' ? 1000 : 200)
  const missing = REQUIRED.filter((k) => !d[k])
  if (missing.length) return { error: 'Required: ' + missing.join(', ') }
  const bad = Object.entries(d).filter(([, v]) => !encodable(v)).map(([k]) => k)
  if (bad.length) return { error: 'Use Latin characters in: ' + bad.join(', ') + ' (the PDF template font cannot print them)' }
  return { data: d }
}

/** First run: register the uploaded DET license as license #1 (source "official"). */
async function seed() {
  if (store.data().licenses.length) return
  const src = path.join(ROOT, 'public', licensePdf.src)
  if (!fs.existsSync(src)) return
  await store.tx(async (db) => {
    const id = ++db.seq
    await store.copy(src, store.currentPdf(id))
    db.licenses.push({
      id, source: 'official', version: 1, versions: [], createdAt: now(), updatedAt: now(), updatedBy: 'system',
      fileName: licensePdf.fileName,
      data: {
        licenseNo: official.licenseNo, companyName: official.companyName.en, tradeName: official.businessName.en,
        legalType: official.legalType.en, authority: official.category.en, activities: official.activities.map((a) => a.en).join(', '),
        issueDate: official.issueDate, expiryDate: official.expiryDate,
        owner: official.members[0].name.en, manager: official.members[1].name.en,
        address: official.address.text, phone: official.address.mobile, email: official.address.email, notes: ''
      }
    })
    db.audit.unshift({ id: 1, at: now(), user: 'system', ip: '', action: 'seed', licenseId: id, details: 'Imported ' + licensePdf.src })
  })
}

/* ── auth ────────────────────────────────────────────── */
api.post('/auth/login', limiter(10, 15 * 60 * 1000), json, async (req, res) => {
  if (!configured()) return res.status(503).json({ error: 'Admin sign-in is not configured on the server (set ADMIN_PASSWORD and APP_SECRET in .env)' })
  const token = login(str(req.body?.user, 100), String(req.body?.password ?? '').slice(0, 200))
  if (!token) return res.status(401).json({ error: 'Wrong user name or password' })
  req.user = str(req.body.user, 100)
  await store.tx((db) => audit(db, req, 'login', null))
  res.json({ token, user: req.user })
})
api.get('/auth/me', requireAdmin, (req, res) => res.json({ user: req.user }))

/* ── licenses ────────────────────────────────────────── */
api.get('/licenses', requireAdmin, (req, res) => res.json(store.data().licenses.map(view)))

api.get('/licenses/:id', requireAdmin, (req, res) => {
  const l = find(req.params.id)
  if (!l) return res.status(404).json({ error: 'License not found' })
  res.json(view(l))
})

api.post('/licenses', requireAdmin, json, async (req, res) => {
  const { data, error } = cleanData(req.body)
  if (error) return res.status(422).json({ error })
  const lic = await store.tx(async (db) => {
    const l = { id: ++db.seq, source: 'system', version: 1, versions: [], createdAt: now(), updatedAt: now(), updatedBy: req.user, data }
    l.fileName = `license_${l.id}.pdf`
    await store.writePdf(store.currentPdf(l.id), await renderLicensePdf(l))
    db.licenses.push(l)
    audit(db, req, 'create', l.id, data.licenseNo)
    return l
  })
  res.status(201).json(view(lic))
})

api.put('/licenses/:id', requireAdmin, json, async (req, res) => {
  const l = find(req.params.id)
  if (!l) return res.status(404).json({ error: 'License not found' })
  if (l.source !== 'system') return res.status(409).json({ error: 'This license was issued by an authority; its data cannot be changed here' })
  const { data, error } = cleanData(req.body)
  if (error) return res.status(422).json({ error })
  await store.tx(async (db) => {
    const changed = Object.keys(data).filter((k) => data[k] !== l.data[k])
    l.data = data
    await replacePdf(l, await renderLicensePdf({ ...l, version: l.version + 1 }), req, 'Regenerated from form')
    audit(db, req, 'update-data', l.id, changed.join(', ') || 'no field changes')
  })
  res.json(view(l))
})

api.get('/licenses/:id/pdf', requireAdmin, (req, res) => {
  const l = find(req.params.id)
  if (!l) return res.status(404).json({ error: 'License not found' })
  // never cache: a just-saved PDF must download immediately
  res.set({ 'Cache-Control': 'no-store, max-age=0', ETag: `"lic-${l.id}-v${l.version}"`, 'Content-Disposition': `inline; filename="${l.fileName}"` })
  res.type('application/pdf').sendFile(store.currentPdf(l.id))
})

api.put('/licenses/:id/pdf', requireAdmin, pdfBody, async (req, res) => {
  const l = find(req.params.id)
  if (!l) return res.status(404).json({ error: 'License not found' })
  if (!isPdf(req.body)) return res.status(415).json({ error: 'The upload is not a PDF' })
  const note = str(req.get('x-edit-note'), 300) || 'Edited in PDF editor'
  await store.tx(async (db) => {
    await replacePdf(l, req.body, req, note)
    audit(db, req, 'edit-pdf', l.id, note)
  })
  res.json(view(l))
})

api.get('/licenses/:id/versions/:v', requireAdmin, (req, res) => {
  const l = find(req.params.id)
  const v = Number(req.params.v)
  if (!l || !l.versions.some((x) => x.v === v)) return res.status(404).json({ error: 'Version not found' })
  res.set({ 'Cache-Control': 'no-store', 'Content-Disposition': `attachment; filename="license_${l.id}_v${v}.pdf"` })
  res.type('application/pdf').sendFile(store.versionPdf(l.id, v))
})

api.post('/licenses/:id/versions/:v/restore', requireAdmin, async (req, res) => {
  const l = find(req.params.id)
  const v = Number(req.params.v)
  if (!l || !l.versions.some((x) => x.v === v)) return res.status(404).json({ error: 'Version not found' })
  await store.tx(async (db) => {
    const bytes = await store.readPdf(store.versionPdf(l.id, v))
    await replacePdf(l, bytes, req, `Restored version ${v}`)
    audit(db, req, 'restore', l.id, `v${v}`)
  })
  res.json(view(l))
})

api.get('/audit', requireAdmin, (req, res) => {
  const id = req.query.license ? Number(req.query.license) : null
  res.json(store.data().audit.filter((a) => id === null || a.licenseId === id).slice(0, 300))
})

/* ── public forms ────────────────────────────────────── */
const formLimit = limiter(8, 10 * 60 * 1000)
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

api.post('/contact', formLimit, json, async (req, res) => {
  const b = req.body || {}
  if (b.website) return res.status(204).end() // honeypot
  const m = { name: str(b.name, 120), phone: str(b.phone, 20), email: str(b.email, 200), message: str(b.message, 1000), lang: b.lang === 'ar' ? 'ar' : 'en' }
  if (m.name.length < 2 || !/^\+?[0-9\s-]{9,15}$/.test(m.phone) || !EMAIL.test(m.email) || m.message.length < 5) return res.status(422).json({ error: 'Please check the form fields' })
  await store.tx((db) => { db.messages.unshift({ id: db.messages.length + 1, at: now(), ip: req.ip, ...m }) })
  res.status(201).json({ ok: true })
})

api.post('/newsletter', formLimit, json, async (req, res) => {
  const b = req.body || {}
  if (b.website) return res.status(204).end()
  const email = str(b.email, 200).toLowerCase()
  if (!EMAIL.test(email)) return res.status(422).json({ error: 'Invalid email' })
  await store.tx((db) => { if (!db.subscribers.some((s) => s.email === email)) db.subscribers.push({ email, at: now() }) })
  res.status(201).json({ ok: true })
})

api.get('/messages', requireAdmin, (req, res) => res.json(store.data().messages.slice(0, 300)))

api.use((req, res) => res.status(404).json({ error: 'Not found' }))
// eslint-disable-next-line no-unused-vars
api.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500
  if (status >= 500) console.error(err)
  res.status(status).json({ error: status === 413 ? 'The file is too large (max 25 MB)' : status >= 500 ? 'Server error' : err.message })
})

/* ── production: serve the built site ─────────────────── */
const DIST = path.join(ROOT, 'dist')
if (fs.existsSync(DIST)) {
  app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y' }))
  app.use(express.static(DIST, { maxAge: '1h', index: false }))
  app.get(/^\/(?!api\/).*/, (req, res) => res.set('Cache-Control', 'no-cache').sendFile(path.join(DIST, 'index.html')))
}

await store.load()
await seed()

app.listen(PORT, () => {
  console.log(`Old City server on http://localhost:${PORT}` + (configured() ? '' : '\n  ! Admin sign-in disabled: set ADMIN_PASSWORD (10+ chars) and APP_SECRET (32+ chars) in .env'))
})
