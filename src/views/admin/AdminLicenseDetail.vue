<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { api, saveFile } from '../../api'
import { toast } from '../../composables/toast'
import AdminBar from '../../components/admin/AdminBar.vue'
import PdfViewer from '../../components/PdfViewer.vue'

const { t, locale } = useI18n()
const route = useRoute()
const id = route.params.id
const lic = ref(null)
const log = ref([])
const pdfUrl = ref('')
const failed = ref('')
const restoring = ref(0)

const when = (iso) => new Date(iso).toLocaleString(locale.value === 'ar' ? 'ar-AE' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })

async function load() {
  failed.value = ''
  try {
    const [l, a] = await Promise.all([api('/licenses/' + id), api('/audit', { query: { license: id } })])
    lic.value = l
    log.value = a
    const bytes = await api(`/licenses/${id}/pdf`, { as: 'bytes', query: { v: l.version } })
    if (pdfUrl.value) URL.revokeObjectURL(pdfUrl.value)
    pdfUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (e) {
    failed.value = e.status === 0 ? t('admin.errors.network') : e.message
  }
}
async function downloadVersion(v) {
  try { saveFile(await api(`/licenses/${id}/versions/${v}`, { as: 'bytes' }), `license_${id}_v${v}.pdf`) } catch (e) { toast(e.message, 'error') }
}
async function restore(v) {
  if (!window.confirm(t('admin.detail.confirmRestore', { v }))) return
  restoring.value = v
  try {
    await api(`/licenses/${id}/versions/${v}/restore`, { method: 'POST' })
    toast(t('admin.detail.restored', { v }), 'success')
    await load()
  } catch (e) { toast(e.message, 'error') } finally { restoring.value = 0 }
}
onMounted(load)
onBeforeUnmount(() => pdfUrl.value && URL.revokeObjectURL(pdfUrl.value))
</script>

<template>
  <section class="section adm">
    <div class="container">
      <AdminBar :title="lic ? lic.data.companyName : $t('admin.detail.title')" :crumbs="[{ label: '#' + id }]">
        <template v-if="lic">
          <RouterLink :to="`/admin/licenses/${id}/pdf`" class="btn btn-primary btn-sm"><i class="bi bi-pencil-square"></i> {{ $t('admin.editPdf') }}</RouterLink>
          <RouterLink v-if="lic.source === 'system'" :to="`/admin/licenses/${id}/edit`" class="btn btn-outline btn-sm"><i class="bi bi-ui-checks"></i> {{ $t('admin.editData') }}</RouterLink>
        </template>
      </AdminBar>

      <div v-if="failed" class="adm-state" role="alert"><i class="bi bi-exclamation-octagon"></i><p>{{ failed }}</p><button type="button" class="btn btn-outline btn-sm" @click="load">{{ $t('viewer.retry') }}</button></div>
      <div v-else-if="!lic" class="adm-list" aria-busy="true"><div v-for="n in 2" :key="n" class="adm-row skel"><i></i><i></i><i></i></div></div>
      <template v-else>
        <p v-if="lic.source === 'official'" class="adm-note"><i class="bi bi-bank"></i> {{ $t('admin.detail.officialNote') }}</p>
        <div class="kv-grid">
          <div v-for="(v, k) in lic.data" v-show="v" :key="k" class="kv">
            <div><small>{{ $t('admin.fields.' + k) }}</small><b :dir="/[؀-ۿ]/.test(v) ? 'rtl' : 'ltr'">{{ v }}</b></div>
          </div>
          <div class="kv"><div><small>{{ $t('admin.detail.current') }}</small><b>{{ $t('admin.list.version', { v: lic.version }) }} · {{ when(lic.updatedAt) }}</b></div></div>
        </div>

        <h2 class="lic-h"><i class="bi bi-clock-history"></i>{{ $t('admin.detail.versions') }}</h2>
        <p v-if="!lic.versions.length" class="adm-state">{{ $t('admin.detail.noVersions') }}</p>
        <div v-else class="tbl"><table>
          <thead><tr><th>{{ $t('admin.detail.version') }}</th><th>{{ $t('admin.detail.savedAt') }}</th><th>{{ $t('admin.detail.by') }}</th><th>{{ $t('admin.detail.note') }}</th><th><span class="sr-only">{{ $t('admin.detail.actions') }}</span></th></tr></thead>
          <tbody>
            <tr v-for="v in lic.versions" :key="v.v">
              <td><b class="ltr">v{{ v.v }}</b></td><td>{{ when(v.at) }}</td><td>{{ v.by }}</td><td>{{ v.note }}</td>
              <td class="adm-td-actions">
                <button type="button" class="btn btn-outline btn-sm" @click="downloadVersion(v.v)"><i class="bi bi-download"></i></button>
                <button type="button" class="btn btn-outline btn-sm" :disabled="!!restoring" @click="restore(v.v)"><span v-if="restoring === v.v" class="spin" aria-hidden="true"></span><i v-else class="bi bi-arrow-counterclockwise"></i> {{ $t('admin.detail.restore') }}</button>
              </td>
            </tr>
          </tbody>
        </table></div>

        <h2 class="lic-h"><i class="bi bi-journal-text"></i>{{ $t('admin.detail.audit') }}</h2>
        <div class="tbl"><table>
          <thead><tr><th>{{ $t('admin.detail.when') }}</th><th>{{ $t('admin.detail.by') }}</th><th>{{ $t('admin.detail.action') }}</th><th>{{ $t('admin.detail.note') }}</th></tr></thead>
          <tbody><tr v-for="a in log" :key="a.id"><td>{{ when(a.at) }}</td><td>{{ a.user }}</td><td>{{ $t('admin.actions.' + a.action) }}</td><td>{{ a.details }}</td></tr></tbody>
        </table></div>

        <h2 class="lic-h"><i class="bi bi-file-earmark-pdf"></i>{{ $t('admin.detail.preview') }}</h2>
        <PdfViewer v-if="pdfUrl" :key="pdfUrl" :src="pdfUrl" :file-name="lic.fileName" />
      </template>
    </div>
  </section>
</template>
