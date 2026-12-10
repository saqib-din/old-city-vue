<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { site, waLink } from '../data/site'
const show = ref(false)
const onScroll = () => (show.value = window.scrollY > 700)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="sticky-bar">
    <a :href="'tel:' + site.phones[0].href" class="btn btn-ghost btn-sm"><i class="bi bi-telephone-fill"></i> Call</a>
    <RouterLink to="/quote" class="btn btn-gold btn-sm">Get Free Quote</RouterLink>
  </div>
  <a :href="waLink()" class="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i
      class="bi bi-whatsapp"></i></a>
  <button class="to-top" :class="{ show }" aria-label="Back to top" @click="toTop"><i
      class="bi bi-arrow-up"></i></button>
</template>
