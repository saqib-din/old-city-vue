// File-based storage: storage/db.json (licenses, audit log, messages, subscribers)
// and the PDFs under storage/licenses/{id}/. Writes are serialised and atomic
// (write to a temp file, then rename) so a crash never leaves half a file behind.
import fs from 'node:fs/promises'
import path from 'node:path'

export const STORE = path.resolve(process.env.STORAGE_DIR || 'storage')
const DB = path.join(STORE, 'db.json')
const EMPTY = { seq: 0, licenses: [], audit: [], messages: [], subscribers: [] }

let db = null
let queue = Promise.resolve()

export async function load() {
  await fs.mkdir(path.join(STORE, 'licenses'), { recursive: true })
  try {
    db = { ...EMPTY, ...JSON.parse(await fs.readFile(DB, 'utf8')) }
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
    db = structuredClone(EMPTY)
  }
  return db
}
export const data = () => db

async function atomicWrite(file, buf) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  const tmp = file + '.' + process.pid + '.tmp'
  await fs.writeFile(tmp, buf)
  await fs.rename(tmp, file)
}

/** Run fn(db) under the write lock, then persist db.json. */
export function tx(fn) {
  const run = queue.then(async () => {
    const out = await fn(db)
    await atomicWrite(DB, JSON.stringify(db, null, 2))
    return out
  })
  queue = run.catch(() => {})
  return run
}

export const licenseDir = (id) => path.join(STORE, 'licenses', String(id))
export const currentPdf = (id) => path.join(licenseDir(id), 'current.pdf')
export const versionPdf = (id, v) => path.join(licenseDir(id), 'versions', `license_${id}_v${v}.pdf`)
export const writePdf = (file, bytes) => atomicWrite(file, bytes)
export const readPdf = (file) => fs.readFile(file)
export const copy = async (from, to) => { await fs.mkdir(path.dirname(to), { recursive: true }); await fs.copyFile(from, to) }
