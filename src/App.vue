<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { applyMeta } from './router'
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
import ContactStrip from './components/ContactStrip.vue'
import FloatingActions from './components/FloatingActions.vue'
import ToastHost from './components/ToastHost.vue'

const { locale } = useI18n()
const route = useRoute()
// re-title static pages when the language changes (detail pages watch the locale themselves)
watch(locale, () => { if (!route.meta.own) applyMeta(route) })
</script>

<template>
  <AppNavbar />
  <main>
    <RouterView v-slot="{ Component, route: r }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="r.path" />
      </Transition>
    </RouterView>
  </main>
  <ContactStrip v-if="!route.meta.admin" />
  <AppFooter />
  <FloatingActions />
  <ToastHost />
</template>
