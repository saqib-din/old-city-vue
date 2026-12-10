<script setup>
import { useContent } from '../data/content'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
const c = useContent()
const no = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <PageHero img="plant-3" :eyebrow="$t('services.hero.eyebrow')" :title="$t('services.hero.title')" :accent="$t('services.hero.accent')" :lead="$t('services.hero.lead')" :crumbs="[{ label: $t('nav.services') }]" />

  <section class="section" style="padding-top:40px">
    <div class="container">
      <article v-for="(s, i) in c.services" :key="s.slug" class="srow" :class="{ flip: i % 2 }">
        <div class="srow-img" v-reveal><img :src="s.hero" :alt="s.name" loading="lazy" /><span class="tile-no">{{ no(i) }}</span></div>
        <div>
          <div class="eyebrow" v-reveal><span class="ltr">{{ no(i) }}</span> · {{ s.tag }}</div>
          <h2 v-reveal>{{ s.name }}</h2>
          <p v-reveal>{{ s.overview }}</p>
          <div class="kpis" v-reveal><div v-for="(h, k) in s.highlights" :key="k"><b>{{ h.n }}</b><small>{{ h.t }}</small></div></div>
          <RouterLink :to="'/services/' + s.slug" class="btn btn-primary" v-reveal>{{ $t('common.viewService') }} <i class="bi bi-arrow-right"></i></RouterLink>
        </div>
      </article>
    </div>
  </section>

  <CtaBand :title="$t('services.ctaTitle')" />
</template>
