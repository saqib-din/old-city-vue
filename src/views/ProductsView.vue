<script setup>
import { materials, trucks, faqs } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'

const sands = materials.filter((m) => m.cat === 'sand')
const aggs = materials.filter((m) => m.cat === 'aggregate')
</script>

<template>
  <PageHero img="/img/plant-1.jpg" eyebrow="Materials" title="Sand, gravel &" accent="road base." lead="Ten grades from our own wash plant and crushers — supplied from 3 m³ up to 2,700 m³ a day across Dubai, Jebel Ali and Sharjah." :crumbs="[{ label: 'Materials' }]">
    <div class="ph-facts">
      <span><b>1,800–2,700</b> m³ per day</span>
      <span><b>3 · 20 · 45</b> m³ loads</span>
      <span><b>Since 2015</b></span>
      <span><b>Supplier</b> not a trader</span>
    </div>
  </PageHero>

  <section class="section">
    <div class="container">
      <SectionHead eyebrow="01 · Sand" title="Six grades of" accent="sand." sub="Washed, screened, dune and silica sand for plaster, blocks, landscaping, play areas and filling." />
      <div class="mat-grid"><ProductCard v-for="(p, i) in sands" :key="p.slug" :p="p" :delay="i % 3" /></div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead eyebrow="02 · Road base & aggregate" title="Built to" accent="carry load." sub="Quarry and recycled road base, crushed aggregate in all standard sizes and decorative gravel." />
      <div class="mat-grid"><ProductCard v-for="(p, i) in aggs" :key="p.slug" :p="p" :delay="i % 3" /></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead eyebrow="03 · Quick reference" title="Material" accent="overview." />
      <div class="tbl" v-reveal>
        <table>
          <thead><tr><th>Material</th><th>Also known as</th><th>Density (loose)</th><th>Truck load (45 m³)</th><th></th></tr></thead>
          <tbody>
            <tr v-for="m in materials" :key="m.slug">
              <td><span class="tbl-m"><img :src="m.img" alt="" /><b>{{ m.name }}</b></span></td>
              <td>{{ m.aka }}</td>
              <td>≈ {{ m.density }} t/m³</td>
              <td>≈ {{ Math.round(m.density * trucks[2].m3) }} t</td>
              <td><RouterLink :to="'/products/' + m.slug">Specs <i class="bi bi-arrow-right"></i></RouterLink></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center eyebrow="04 · FAQ" title="Material" accent="questions." />
      <FaqList :items="faqs.filter((f) => f.cat !== 'Company').slice(0, 6)" />
    </div>
  </section>

  <CtaBand pad />
</template>
