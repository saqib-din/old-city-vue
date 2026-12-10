<script setup>
defineProps({
  eyebrow: String,
  title: String,
  accent: String,
  lead: String,
  crumbs: { type: Array, default: () => [] }
})
</script>

<template>
  <section class="page-hero">
    <div class="blob a"></div><div class="blob b"></div>
    <div class="wrap">
      <div v-if="crumbs.length" class="crumbs" v-reveal>
        <RouterLink to="/">Home</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <i class="bi bi-chevron-right"></i>
          <RouterLink v-if="c.to" :to="c.to">{{ c.label }}</RouterLink>
          <span v-else>{{ c.label }}</span>
        </template>
      </div>
      <div v-if="eyebrow" class="eyebrow" v-reveal>{{ eyebrow }}</div>
      <h1 v-reveal="1">{{ title }} <span v-if="accent" class="grad">{{ accent }}</span></h1>
      <p v-if="lead" class="lead" v-reveal="2">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
