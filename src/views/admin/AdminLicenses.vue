<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { api, saveFile } from '../../api'
import { toast } from '../../composables/toast'
import AdminBar from '../../components/admin/AdminBar.vue'

const { t } = useI18n()
const items = ref(null)
const failed = ref('')

async function load() {
  failed.value = ''
  try { items.value = await api('/licenses') } catch (e) { failed.value = e.status === 0 ? t('admin.errors.network') : e.message }
}
async function download(l) {
  try { saveFile(await api(`/licenses/${l.id}/pdf`, { as: 'bytes', query: { v: l.version } }), l.fileName) } catch (e) { toast(e.message, 'error') }
}
onMounted(load)
</script>

<template>
  <section class="section adm">
    <div class="container">
      <AdminBar :title="$t('admin.list.title')">
        <RouterLink to="/admin/licenses/new" class="btn btn-primary btn-sm"><i class="bi bi-plus-lg"></i> {{ $t('admin.list.new') }}</RouterLink>
      </AdminBar>

      <div v-if="failed" class="adm-state" role="alert">
        <i class="bi bi-exclamation-octagon"></i><p>{{ failed }}</p>
        <button type="button" class="btn btn-outline btn-sm" @click="load"><i class="bi bi-arrow-clockwise"></i> {{ $t('viewer.retry') }}</button>
      </div>
      <div v-else-if="!items" class="adm-list" aria-busy="true">
        <div v-for="n in 3" :key="n" class="adm-row skel"><i></i><i></i><i></i></div>
      </div>
      <p v-else-if="!items.length" class="adm-state">{{ $t('admin.list.empty') }}</p>
      <div v-else class="adm-list">
        <article v-for="l in items" :key="l.id" class="adm-row">
          <div class="adm-row-main">
            <span class="adm-src" :class="l.source"><i class="bi" :class="l.source === 'official' ? 'bi-bank' : 'bi-gear'"></i> {{ $t('admin.source.' + l.source) }}</span>
            <RouterLink :to="`/admin/licenses/${l.id}`" class="adm-row-title">{{ l.data.companyName }}</RouterLink>
            <small><span class="ltr">{{ l.data.licenseNo }}</span> · {{ $t('admin.list.validTo', { date: l.data.expiryDate }) }} · {{ $t('admin.list.version', { v: l.version }) }}</small>
          </div>
          <div class="adm-row-actions">
            <RouterLink :to="`/admin/licenses/${l.id}/pdf`" class="btn btn-primary btn-sm"><i class="bi bi-pencil-square"></i> {{ $t('admin.editPdf') }}</RouterLink>
            <RouterLink v-if="l.source === 'system'" :to="`/admin/licenses/${l.id}/edit`" class="btn btn-outline btn-sm"><i class="bi bi-ui-checks"></i> {{ $t('admin.editData') }}</RouterLink>
            <RouterLink :to="`/admin/licenses/${l.id}`" class="btn btn-outline btn-sm"><i class="bi bi-eye"></i> {{ $t('admin.view') }}</RouterLink>
            <button type="button" class="btn btn-outline btn-sm" :aria-label="$t('viewer.download')" :title="$t('viewer.download')" @click="download(l)"><i class="bi bi-download"></i></button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
