<script setup>
import { toasts, dismiss } from '../composables/toast'
const icon = { success: 'bi-check-circle-fill', error: 'bi-exclamation-octagon-fill', info: 'bi-info-circle-fill' }
</script>

<template>
  <div class="toasts" role="status" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="t in toasts" :key="t.id" class="toast" :class="t.type">
        <i class="bi" :class="icon[t.type]"></i>
        <span>{{ t.text }}</span>
        <button type="button" :aria-label="$t('common.close')" @click="dismiss(t.id)"><i class="bi bi-x-lg"></i></button>
      </div>
    </TransitionGroup>
  </div>
</template>
