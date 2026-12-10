<script setup>
import { useRoute } from 'vue-router'
import PageHero from '../components/PageHero.vue'
import QuoteTool from '../components/QuoteTool.vue'
import { site, waLink } from '../data/site'
const route = useRoute()
</script>

<template>
  <PageHero img="/img/plant-5.jpg" eyebrow="Truck calculator" title="Send it." accent="Get a price." lead="Choose the material and quantity in m³ — we work out the trucks and send your request straight to our team." :crumbs="[{ label: 'Get a Price' }]" />
  <section class="section">
    <div class="container">
      <QuoteTool :material="String(route.query.m || '')" />
      <div class="grid g3" style="margin-top:40px">
        <a :href="waLink()" target="_blank" rel="noopener" class="card qc" v-reveal><span class="icon-box"><i class="bi bi-whatsapp"></i></span><h3>WhatsApp</h3><p>{{ site.whatsappLabel }}</p></a>
        <a :href="'tel:' + site.phones[0].href" class="card qc" v-reveal="1"><span class="icon-box"><i class="bi bi-telephone"></i></span><h3>Call us</h3><p>{{ site.phones[0].label }}</p></a>
        <a :href="'mailto:' + site.email + '?subject=BOQ%20pricing%20request'" class="card qc" v-reveal="2"><span class="icon-box"><i class="bi bi-file-earmark-spreadsheet"></i></span><h3>Tender / BOQ</h3><p>Email your BOQ for full pricing</p></a>
      </div>
    </div>
  </section>
</template>
