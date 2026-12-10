<script setup>
import { site } from '../data/site'
defineProps({
  title: { type: String, default: 'Your Next Delivery,' },
  accent: { type: String, default: 'Sorted Today.' },
  text: { type: String, default: 'Tell us what you need and get premium recycled sand or aggregate delivered on time, anywhere in the UAE.' }
})
</script>

<template>
  <section style="padding-top:0">
    <div class="wrap">
      <div class="cta-band" v-reveal>
        <h2>{{ title }} <span class="grad">{{ accent }}</span></h2>
        <p>{{ text }}</p>
        <div class="hero-cta" style="margin-bottom:0">
          <RouterLink to="/quote" class="btn btn-gold">Get a Free Quote</RouterLink>
          <a :href="'tel:' + site.phones[0].href" class="btn btn-ghost"><i class="bi bi-telephone-fill"></i> Call {{
            site.phones[0].label }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
