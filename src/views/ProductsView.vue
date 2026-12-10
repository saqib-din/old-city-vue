<script setup>
import { products } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <PageHero eyebrow="Our Materials" title="Premium Recycled" accent="Sands & Aggregates" lead="Sustainable · reliable · on-time. Everything your site needs, processed from construction waste and delivered across the UAE." :crumbs="[{ label: 'Products' }]" />

  <section style="padding-top:30px">
    <div class="wrap grid g3">
      <ProductCard v-for="(p, i) in products" :key="p.slug" :p="p" :delay="i % 3" />
    </div>
  </section>

  <section style="padding-top:0">
    <div class="wrap">
      <SectionHead eyebrow="Quick Guide" title="Which Material Is" accent="Right For Your Job?" sub="A simple overview to help you pick the right product." />
      <div class="tbl-wrap" v-reveal>
        <table>
          <thead><tr><th>Material</th><th>Best For</th><th>Details</th></tr></thead>
          <tbody>
            <tr v-for="p in products" :key="p.slug">
              <td><b>{{ p.name }}</b></td>
              <td>{{ p.bestFor }}</td>
              <td><RouterLink :to="'/products/' + p.slug">View <i class="bi bi-arrow-right"></i></RouterLink></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <CtaBand title="Not Sure What You Need?" accent="Ask Our Team." text="Tell us about your project and we will recommend the right material, quantity and delivery plan." />
</template>
