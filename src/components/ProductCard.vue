<script setup>
defineProps({ p: { type: Object, required: true }, delay: { type: Number, default: 0 } })
</script>

<template>
  <RouterLink :to="'/products/' + p.slug" class="specimen" v-reveal="delay">
    <div class="sp-sample"><img :src="p.img" :alt="p.name" loading="lazy" /></div>
    <div class="sp-body">
      <small>{{ p.aka }}</small>
      <h3>{{ p.name }}</h3>
      <p>{{ p.short }}</p>
    </div>
    <span class="sp-go" aria-hidden="true"><i class="bi bi-arrow-up-right"></i></span>
  </RouterLink>
</template>
