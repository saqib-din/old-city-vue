<script setup>
import { ref, shallowRef, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, onBeforeRouteLeave } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { api, saveFile } from '../../api'
import { toast } from '../../composables/toast'
import AdminBar from '../../components/admin/AdminBar.vue'
import PdfEditor from '../../components/PdfEditor.vue'

const { t } = useI18n()
const route = useRoute()
const id = route.params.id
const lic = ref(null)
const bytes = shallowRef(null)
const failed = ref('')
const saving = ref(false)
const dirty = ref(false)
const editor = ref(null)

async function load() {
  failed.value = ''
  try {
    lic.value = await api('/licenses/' + id)
    bytes.value = await api(`/licenses/${id}/pdf`, { as: 'bytes', query: { v: lic.value.version } })
  } catch (e) {
    failed.value = e.status === 0 ? t('admin.errors.network') : e.message
  }
}

async function save(pdf) {
  saving.value = true
  try {
    lic.value = await api(`/licenses/${id}/pdf`, { method: 'PUT', pdf, headers: { 'X-Edit-Note': `${editor.value?.changeCount ?? ''} change(s) in PDF editor` } })
    toast(t('editor.saved', { v: lic.value.version }), 'success', 6000)
    dirty.value = false
    // reload the stored file so the editor starts again from what is now on the server
    bytes.value = await api(`/licenses/${id}/pdf`, { as: 'bytes', query: { v: lic.value.version } })
  } catch (e) {
    toast(e.status === 0 ? t('admin.errors.network') : t('editor.saveError') + ' ' + e.message, 'error', 7000)
  } finally {
    saving.value = false
  }
}
function download(pdf) {
  if (pdf) saveFile(pdf, (lic.value?.fileName || 'license.pdf').replace(/\.pdf$/i, '') + '-preview.pdf')
  else if (bytes.value) saveFile(bytes.value, lic.value?.fileName || 'license.pdf')
}

const warn = (e) => { if (dirty.value) { e.preventDefault(); e.returnValue = '' } }
onMounted(() => { load(); window.addEventListener('beforeunload', warn) })
onBeforeUnmount(() => window.removeEventListener('beforeunload', warn))
onBeforeRouteLeave(() => !dirty.value || window.confirm(t('editor.leave')))
</script>

<template>
  <section class="section adm adm-editor">
    <div class="container wide">
      <AdminBar :title="$t('admin.editor.title')" :crumbs="[{ label: lic ? lic.data.companyName : '#' + id, to: '/admin/licenses/' + id }, { label: $t('admin.editPdf') }]">
        <span v-if="lic" class="adm-src" :class="lic.source">{{ $t('admin.list.version', { v: lic.version }) }}</span>
      </AdminBar>
      <div v-if="failed" class="adm-state" role="alert"><i class="bi bi-exclamation-octagon"></i><p>{{ failed }}</p><button type="button" class="btn btn-outline btn-sm" @click="load">{{ $t('viewer.retry') }}</button></div>
      <div v-else-if="!bytes" class="pe" aria-busy="true"><div class="pe-stage"><div class="pv-skel"><i class="h"></i><i class="w85"></i><i class="w70"></i><i></i><i class="w50"></i></div></div></div>
      <PdfEditor v-else ref="editor" :bytes="bytes" :file-name="lic.fileName" :official="lic.source === 'official'" :saving="saving" @save="save" @download="download" @dirty="dirty = $event" />
    </div>
  </section>
</template>
