<script setup>
import PageHero from '../components/PageHero.vue'
import QuoteTool from '../components/QuoteTool.vue'
import { site, waLink } from '../data/site'
</script>

<template>
  <PageHero eyebrow="Instant Quote Tool" title="Build Your Order." accent="Get Pricing in Minutes." lead="Pick your material and quantity — we’ll send it straight to our team on WhatsApp or email for a fast quote." :crumbs="[{ label: 'Get a Quote' }]" />
  <section style="padding-top:20px">
    <div class="wrap">
      <QuoteTool />
      <div class="grid g3" style="margin-top:50px">
        <div class="card qc" v-reveal><div class="icon"><i class="bi bi-whatsapp"></i></div><h3>WhatsApp</h3><p><a :href="waLink()" target="_blank" rel="noopener">{{ site.whatsappLabel }}</a></p></div>
        <div class="card qc" v-reveal="1"><div class="icon"><i class="bi bi-telephone-fill"></i></div><h3>Call Us</h3><p><a :href="'tel:' + site.phones[0].href">{{ site.phones[0].label }}</a></p></div>
        <div class="card qc" v-reveal="2"><div class="icon"><i class="bi bi-envelope-fill"></i></div><h3>Email</h3><p><a :href="'mailto:' + site.email">{{ site.email }}</a></p></div>
      </div>
    </div>
  </section>
</template>
