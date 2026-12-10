<script setup>
import { services } from '../data/site'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <PageHero img="/img/plant-3.jpg" eyebrow="Contracting services" title="We supply it —" accent="and put it in place." lead="Beach nourishment, excavation, temporary roads and plant hire, run with our own machines, trucks and certified operators." :crumbs="[{ label: 'Services' }]" />

  <section class="section" style="padding-top:40px">
    <div class="container">
      <article v-for="(s, i) in services" :key="s.slug" class="srow" :class="{ flip: i % 2 }">
        <div class="srow-img" v-reveal><img :src="s.hero" :alt="s.name" loading="lazy" /><span class="tile-no">{{ String(i + 1).padStart(2, '0') }}</span></div>
        <div>
          <div class="eyebrow" v-reveal>{{ String(i + 1).padStart(2, '0') }} · {{ s.tag }}</div>
          <h2 v-reveal>{{ s.name }}</h2>
          <p v-reveal>{{ s.overview }}</p>
          <div class="kpis" v-reveal><div v-for="h in s.highlights" :key="h.t"><b>{{ h.n }}</b><small>{{ h.t }}</small></div></div>
          <RouterLink :to="'/services/' + s.slug" class="btn btn-primary" v-reveal>View service <i class="bi bi-arrow-right"></i></RouterLink>
        </div>
      </article>
    </div>
  </section>

  <CtaBand title="Machines and material," accent="one call." />
</template>
