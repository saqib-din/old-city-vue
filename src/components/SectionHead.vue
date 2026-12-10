<script setup>
defineProps({ eyebrow: String, title: String, accent: String, sub: String })
</script>

<template>
  <div class="sec-head">
    <div v-if="eyebrow" class="eyebrow" v-reveal>{{ eyebrow }}</div>
    <h2 v-reveal="1">{{ title }} <span v-if="accent" class="grad">{{ accent }}</span></h2>
    <p v-if="sub" v-reveal="2">{{ sub }}</p>
  </div>
</template>
