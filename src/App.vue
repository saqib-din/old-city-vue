<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
import FloatingActions from './components/FloatingActions.vue'

// cursor-follow glow on every .card
function glow(e) {
  const c = e.target.closest && e.target.closest('.card')
  if (!c) return
  const r = c.getBoundingClientRect()
  c.style.setProperty('--mx', e.clientX - r.left + 'px')
  c.style.setProperty('--my', e.clientY - r.top + 'px')
}
onMounted(() => document.addEventListener('mousemove', glow, { passive: true }))
onBeforeUnmount(() => document.removeEventListener('mousemove', glow))
</script>

<template>
  <div class="bg-grid"></div>
  <AppNavbar />
  <main>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
  <FloatingActions />
</template>
