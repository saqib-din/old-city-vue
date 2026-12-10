<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useWa } from '../data/content'
const wa = useWa()
const show = ref(false)
const onScroll = () => (show.value = window.scrollY > 600)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <button class="fab fab-top" :class="{ show }" type="button" :aria-label="$t('common.backToTop')" :title="$t('common.backToTop')" @click="toTop"><i class="bi bi-arrow-up"></i></button>
  <a :href="wa()" class="fab fab-wa" target="_blank" rel="noopener" :aria-label="$t('common.chatWhatsapp')" :title="$t('common.chatWhatsapp')"><i class="bi bi-whatsapp"></i></a>
</template>
