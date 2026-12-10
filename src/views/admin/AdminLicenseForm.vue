<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { api } from '../../api'
import { toast } from '../../composables/toast'
import AdminBar from '../../components/admin/AdminBar.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const id = computed(() => route.params.id)
const editing = computed(() => !!id.value)

// key · input type · required · wide
const FIELDS = [
  ['licenseNo', 'text', true], ['companyName', 'text', true], ['tradeName', 'text'], ['legalType', 'text'],
  ['authority', 'text'], ['issueDate', 'text', true], ['expiryDate', 'text', true], ['owner', 'text'], ['manager', 'text'],
  ['phone', 'tel'], ['email', 'email'], ['activities', 'area', false, true], ['address', 'area', false, true], ['notes', 'area', false, true]
]
const f = reactive(Object.fromEntries(FIELDS.map(([k]) => [k, ''])))
const touched = reactive({})
const loading = ref(false)
const busy = ref(false)
const locked = ref(false)
const DATE = /^\d{2}\/\d{2}\/\d{4}$/
const LATIN = /^[\x09\x0A\x0D\x20-\x7E -ÿ–—‘’“”•…€]*$/

function err(k) {
  const v = f[k].trim()
  const req = FIELDS.find((x) => x[0] === k)[2]
  if (req && !v) return t('contact.form.errors.required')
  if ((k === 'issueDate' || k === 'expiryDate') && v && !DATE.test(v)) return t('admin.form.dateFormat')
  if (k === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t('contact.form.errors.email')
  if (!LATIN.test(v)) return t('admin.form.latinOnly')
  return ''
}
const show = (k) => touched[k] && err(k)

onMounted(async () => {
  if (!editing.value) return
  loading.value = true
  try {
    const l = await api('/licenses/' + id.value)
    Object.assign(f, l.data)
    locked.value = l.source !== 'system'
  } catch (e) { toast(e.message, 'error') } finally { loading.value = false }
})

async function save() {
  FIELDS.forEach(([k]) => (touched[k] = true))
  const bad = FIELDS.find(([k]) => err(k))
  if (bad) { document.getElementById('lf-' + bad[0])?.focus(); return }
  busy.value = true
  try {
    const l = editing.value
      ? await api('/licenses/' + id.value, { method: 'PUT', body: { ...f } })
      : await api('/licenses', { method: 'POST', body: { ...f } })
    toast(editing.value ? t('admin.form.updated') : t('admin.form.created'), 'success')
    router.push('/admin/licenses/' + l.id)
  } catch (e) {
    toast(e.status === 0 ? t('admin.errors.network') : e.message, 'error', 6000)
  } finally { busy.value = false }
}
</script>

<template>
  <section class="section adm">
    <div class="container">
      <AdminBar :title="editing ? $t('admin.form.editTitle') : $t('admin.form.newTitle')" :crumbs="editing ? [{ label: '#' + id, to: '/admin/licenses/' + id }, { label: $t('admin.editData') }] : [{ label: $t('admin.list.new') }]" />
      <p v-if="locked" class="adm-note"><i class="bi bi-lock"></i> {{ $t('admin.form.locked') }}</p>
      <form v-else class="form-card adm-form" :aria-busy="loading" novalidate @submit.prevent="save">
        <p class="adm-hint"><i class="bi bi-info-circle"></i> {{ $t('admin.form.hint') }}</p>
        <div class="adm-grid">
          <div v-for="[k, type, req, wide] in FIELDS" :key="k" class="ff" :class="{ bad: show(k), wide }">
            <textarea v-if="type === 'area'" :id="'lf-' + k" v-model="f[k]" placeholder=" " rows="3" maxlength="1000" dir="ltr" @blur="touched[k] = true"></textarea>
            <input v-else :id="'lf-' + k" v-model="f[k]" :type="type" placeholder=" " maxlength="200" dir="ltr" @blur="touched[k] = true" />
            <label :for="'lf-' + k">{{ $t('admin.fields.' + k) }}{{ req ? ' *' : '' }}</label>
            <small class="ff-err">{{ show(k) || '' }}</small>
          </div>
        </div>
        <div class="btn-row">
          <button type="submit" class="btn btn-primary" :disabled="busy || loading"><span v-if="busy" class="spin" aria-hidden="true"></span><i v-else class="bi bi-check2"></i> {{ editing ? $t('admin.form.update') : $t('admin.form.create') }}</button>
          <RouterLink :to="editing ? '/admin/licenses/' + id : '/admin/licenses'" class="btn btn-outline">{{ $t('viewer.cancel') }}</RouterLink>
        </div>
      </form>
    </div>
  </section>
</template>
