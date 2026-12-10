<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { api, setToken } from '../../api'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const user = ref('')
const password = ref('')
const busy = ref(false)
const err = ref('')

async function submit() {
  err.value = ''
  if (!user.value || !password.value) { err.value = t('admin.login.required'); return }
  busy.value = true
  try {
    const r = await api('/auth/login', { method: 'POST', body: { user: user.value, password: password.value } })
    setToken(r.token)
    const next = String(route.query.next || '')
    router.replace(next.startsWith('/admin') ? next : '/admin/licenses')
  } catch (e) {
    err.value = e.status === 0 ? t('admin.errors.network') : e.message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="section adm">
    <div class="container">
      <form class="adm-login form-card" novalidate @submit.prevent="submit">
        <span class="ci-ic"><i class="bi bi-shield-lock"></i></span>
        <h1>{{ $t('admin.login.title') }}</h1>
        <p>{{ $t('admin.login.sub') }}</p>
        <div class="ff">
          <input id="a-user" v-model="user" type="text" dir="ltr" placeholder=" " autocomplete="username" />
          <label for="a-user">{{ $t('admin.login.user') }}</label>
        </div>
        <div class="ff">
          <input id="a-pass" v-model="password" type="password" dir="ltr" placeholder=" " autocomplete="current-password" />
          <label for="a-pass">{{ $t('admin.login.password') }}</label>
        </div>
        <p v-if="err" class="adm-err" role="alert"><i class="bi bi-exclamation-octagon"></i> {{ err }}</p>
        <button type="submit" class="btn btn-primary btn-block" :disabled="busy">
          <span v-if="busy" class="spin" aria-hidden="true"></span><i v-else class="bi bi-box-arrow-in-right"></i> {{ $t('admin.login.submit') }}
        </button>
      </form>
    </div>
  </section>
</template>
