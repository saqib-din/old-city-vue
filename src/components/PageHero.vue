<script setup>
defineProps({
  eyebrow: String,
  title: String,
  accent: String,
  lead: String,
  img: { type: String, default: '/img/plant-1.jpg' },
  crumbs: { type: Array, default: () => [] }
})
</script>

<template>
  <section class="page-head">
    <div class="ph-bg"><img :src="img" alt="" /></div>
    <div class="shade"></div>
    <div class="container">
      <nav v-if="crumbs.length" class="crumbs enter" aria-label="Breadcrumb">
        <RouterLink to="/">Home</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <i class="bi bi-chevron-right"></i>
          <RouterLink v-if="c.to" :to="c.to">{{ c.label }}</RouterLink>
          <span v-else>{{ c.label }}</span>
        </template>
      </nav>
      <div v-if="eyebrow" class="eyebrow enter" style="--d:1">{{ eyebrow }}</div>
      <h1 class="enter" style="--d:2">{{ title }} <span v-if="accent">{{ accent }}</span></h1>
      <p v-if="lead" class="lead enter" style="--d:3">{{ lead }}</p>
      <div class="enter" style="--d:4"><slot /></div>
    </div>
  </section>
</template>
