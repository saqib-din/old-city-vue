<script setup>
import { ref, computed } from 'vue'
import { useContent } from '../data/content'
import PageHero from '../components/PageHero.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'

const c = useContent()
const cats = computed(() => ['All', ...new Set(c.value.faqs.map((f) => f.cat))])
const cat = ref('All')
const q = ref('')
const items = computed(() => {
  const s = q.value.trim().toLowerCase()
  return c.value.faqs.filter((f) => (cat.value === 'All' || f.cat === cat.value) && (!s || (f.q + ' ' + f.a).toLowerCase().includes(s)))
})
</script>

<template>
  <PageHero img="plant-2" pos="30% center" :eyebrow="$t('faqPage.hero.eyebrow')" :title="$t('faqPage.hero.title')" :accent="$t('faqPage.hero.accent')" :lead="$t('faqPage.hero.lead')" :crumbs="[{ label: $t('nav.faq') }]" />
  <section class="section">
    <div class="container">
      <div class="search"><i class="bi bi-search"></i><input v-model="q" type="search" :placeholder="$t('faqPage.search')" :aria-label="$t('faqPage.searchAria')" /></div>
      <div class="cat-tabs"><div class="tabs"><button v-for="x in cats" :key="x" type="button" :class="{ on: cat === x }" :aria-pressed="cat === x" @click="cat = x">{{ x === 'All' ? $t('faqPage.all') : $t('faqPage.cats.' + x) }}</button></div></div>
      <FaqList v-if="items.length" :key="cat + q" :items="items" />
      <p v-else class="empty">{{ $t('faqPage.empty') }} <RouterLink to="/contact" class="accent">{{ $t('faqPage.emptyLink') }}</RouterLink></p>
    </div>
  </section>
  <CtaBand :title="$t('faqPage.ctaTitle')" :text="$t('faqPage.ctaText')" />
</template>
