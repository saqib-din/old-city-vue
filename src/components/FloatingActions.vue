<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { waLink } from '../data/site'
const show = ref(false)
const onScroll = () => (show.value = window.scrollY > 600)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <button class="fab fab-top" :class="{ show }" type="button" aria-label="Back to top" @click="toTop"><i class="bi bi-arrow-up"></i></button>
  <a :href="waLink()" class="fab fab-wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a>
</template>
