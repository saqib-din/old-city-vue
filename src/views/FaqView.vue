<script setup>
import { ref, computed } from 'vue'
import { faqs } from '../data/site'
import PageHero from '../components/PageHero.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'

const cats = ['All', ...new Set(faqs.map((f) => f.cat))]
const cat = ref('All')
const q = ref('')
const items = computed(() =>
  faqs.filter((f) => (cat.value === 'All' || f.cat === cat.value) && (!q.value || (f.q + ' ' + f.a).toLowerCase().includes(q.value.toLowerCase())))
)
</script>

<template>
  <PageHero img="/img/plant-6.jpg" eyebrow="FAQ" title="Frequently asked" accent="questions." lead="Materials, minimum orders, delivery times, truck hours and equipment hire." :crumbs="[{ label: 'FAQ' }]" />
  <section class="section">
    <div class="container">
      <div class="search"><i class="bi bi-search"></i><input v-model="q" type="search" placeholder="Search questions…" aria-label="Search FAQ" /></div>
      <div class="cat-tabs"><div class="tabs"><button v-for="c in cats" :key="c" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button></div></div>
      <FaqList v-if="items.length" :key="cat + q" :items="items" />
      <p v-else class="empty">No questions match your search. <RouterLink to="/contact" class="accent">Contact us</RouterLink> instead.</p>
    </div>
  </section>
  <CtaBand title="Still have" accent="a question?" text="Call, WhatsApp or email us — Monday to Saturday, 08:00 to 18:00." />
</template>
