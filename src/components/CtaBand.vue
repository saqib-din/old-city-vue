<script setup>
import { site, waLink } from '../data/site'
defineProps({
  title: { type: String, default: 'Working on a tender' },
  accent: { type: String, default: 'or a BOQ?' },
  text: { type: String, default: 'Send us your material schedule and we will price it in full — sand, road base, aggregate, haulage and machines from one supplier.' },
  pad: Boolean
})
</script>

<template>
  <section class="section" :class="{ tight: !pad }">
    <div class="container">
      <div class="cta" v-reveal>
        <div>
          <h2>{{ title }} {{ accent }}</h2>
          <p>{{ text }}</p>
        </div>
        <div class="btn-row">
          <RouterLink to="/quote" class="btn btn-dark">Request a Quote <i class="bi bi-arrow-right"></i></RouterLink>
          <a :href="waLink()" target="_blank" rel="noopener" class="btn btn-line-dark"><i class="bi bi-whatsapp"></i> {{ site.whatsappLabel }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
