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
  faqs.filter(
    (f) =>
      (cat.value === 'All' || f.cat === cat.value) &&
      (!q.value || (f.q + ' ' + f.a).toLowerCase().includes(q.value.toLowerCase()))
  )
)
</script>

<template>
  <PageHero eyebrow="FAQ" title="Frequently Asked" accent="Questions" lead="Everything you need to know about our materials, ordering and delivery." :crumbs="[{ label: 'FAQ' }]" />
  <section style="padding-top:20px">
    <div class="wrap">
      <div class="search" v-reveal><i class="bi bi-search"></i><input v-model="q" type="search" placeholder="Search questions…" aria-label="Search FAQ" /></div>
      <div class="tabs" v-reveal="1">
        <button v-for="c in cats" :key="c" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button>
      </div>
      <FaqList v-if="items.length" :key="cat + q" :items="items" />
      <p v-else class="empty">No questions match your search. Try different words or <RouterLink to="/contact" style="color:var(--gold)">contact us</RouterLink>.</p>
    </div>
  </section>
  <CtaBand title="Still Have" accent="Questions?" text="Our team is happy to help — call, message us on WhatsApp or send an email." />
</template>
