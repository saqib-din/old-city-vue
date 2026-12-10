<script setup>
defineProps({ p: { type: Object, required: true }, delay: { type: Number, default: 0 } })
</script>

<template>
  <article class="card product" v-reveal="delay">
    <div class="swatch" :class="p.swatch"><i v-if="p.service" class="bi" :class="p.icon"></i></div>
    <span class="tag">{{ p.tag }}</span>
    <h3>{{ p.title }}</h3>
    <p>{{ p.short }}</p>
    <RouterLink :to="'/products/' + p.slug" class="link">{{ p.service ? 'Learn More' : 'View Details' }} <i class="bi bi-arrow-right"></i></RouterLink>
  </article>
</template>
