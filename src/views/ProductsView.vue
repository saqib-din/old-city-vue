<script setup>
import { computed } from 'vue'
import { useContent } from '../data/content'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'

const c = useContent()
const sands = computed(() => c.value.materials.filter((m) => m.cat === 'sand'))
const aggs = computed(() => c.value.materials.filter((m) => m.cat === 'aggregate'))
const faqs = computed(() => c.value.faqs.filter((f) => f.cat !== 'Company').slice(0, 6))
</script>

<template>
  <PageHero img="plant-2" :eyebrow="$t('products.hero.eyebrow')" :title="$t('products.hero.title')" :accent="$t('products.hero.accent')" :lead="$t('products.hero.lead')" :crumbs="[{ label: $t('nav.materials') }]">
    <div class="ph-facts">
      <span><b class="ltr">1,800–2,700</b> {{ $t('products.facts.perDay') }}</span>
      <span><b class="ltr">3 · 20 · 45</b> {{ $t('products.facts.loads') }}</span>
      <span><b>{{ $t('products.facts.since') }}</b></span>
      <span><b>{{ $t('products.facts.supplier') }}</b> {{ $t('products.facts.notTrader') }}</span>
    </div>
  </PageHero>

  <section class="section">
    <div class="container">
      <SectionHead :eyebrow="$t('products.sand.eyebrow')" :title="$t('products.sand.title')" :accent="$t('products.sand.accent')" :sub="$t('products.sand.sub')" />
      <div class="mat-grid"><ProductCard v-for="(p, i) in sands" :key="p.slug" :p="p" :delay="i % 3" /></div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead :eyebrow="$t('products.agg.eyebrow')" :title="$t('products.agg.title')" :accent="$t('products.agg.accent')" :sub="$t('products.agg.sub')" />
      <div class="mat-grid"><ProductCard v-for="(p, i) in aggs" :key="p.slug" :p="p" :delay="i % 3" /></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead :eyebrow="$t('products.table.eyebrow')" :title="$t('products.table.title')" :accent="$t('products.table.accent')" />
      <div class="tbl" v-reveal>
        <table>
          <thead><tr><th>{{ $t('products.table.material') }}</th><th>{{ $t('products.table.aka') }}</th><th>{{ $t('products.table.density') }}</th><th>{{ $t('products.table.load') }}</th><th><span class="sr-only">{{ $t('products.table.specs') }}</span></th></tr></thead>
          <tbody>
            <tr v-for="m in c.materials" :key="m.slug">
              <td><span class="tbl-m"><img :src="m.img" alt="" /><b>{{ m.name }}</b></span></td>
              <td>{{ m.aka }}</td>
              <td><span class="ltr">≈ {{ m.density }} t/m³</span></td>
              <td><span class="ltr">≈ {{ Math.round(m.density * c.trucks[2].m3) }} t</span></td>
              <td><RouterLink :to="'/products/' + m.slug">{{ $t('products.table.specs') }} <i class="bi bi-arrow-right"></i></RouterLink></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center :eyebrow="$t('products.faq.eyebrow')" :title="$t('products.faq.title')" :accent="$t('products.faq.accent')" />
      <FaqList :items="faqs" />
    </div>
  </section>

  <CtaBand pad />
</template>
