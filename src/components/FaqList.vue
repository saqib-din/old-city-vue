<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <div class="faq">
    <details v-for="f in items" :key="f.q" v-reveal>
      <summary>{{ f.q }} <i class="bi bi-plus-lg"></i></summary>
      <p>{{ f.a }}</p>
    </details>
  </div>
</template>
