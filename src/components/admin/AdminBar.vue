<script setup>
import { useRouter } from 'vue-router'
import { setToken } from '../../api'
defineProps({ title: String, crumbs: { type: Array, default: () => [] } })
const router = useRouter()
function signOut() { setToken(''); router.push({ name: 'admin-login' }) }
</script>

<template>
  <div class="adm-bar">
    <div>
      <nav class="adm-crumbs" :aria-label="$t('common.breadcrumb')">
        <RouterLink to="/admin/licenses"><i class="bi bi-shield-lock"></i> {{ $t('admin.area') }}</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <i class="bi bi-chevron-right"></i>
          <RouterLink v-if="c.to" :to="c.to">{{ c.label }}</RouterLink>
          <span v-else aria-current="page">{{ c.label }}</span>
        </template>
      </nav>
      <h1>{{ title }}</h1>
    </div>
    <div class="adm-bar-actions">
      <slot />
      <button type="button" class="btn btn-outline btn-sm" @click="signOut"><i class="bi bi-box-arrow-right"></i> {{ $t('admin.signOut') }}</button>
    </div>
  </div>
</template>
