<script setup>
defineProps({ eyebrow: String, title: String, accent: String, sub: String, center: Boolean })
</script>

<template>
  <div class="sec-head" :class="{ center }" v-reveal>
    <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
    <h2>{{ title }} <span v-if="accent" class="accent">{{ accent }}</span></h2>
    <p v-if="sub">{{ sub }}</p>
  </div>
</template>
