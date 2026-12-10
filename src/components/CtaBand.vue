<script setup>
import { useContent, useWa } from '../data/content'
defineProps({ title: String, text: String, pad: Boolean })
const c = useContent()
const wa = useWa()
</script>

<template>
  <section class="section" :class="{ tight: !pad }">
    <div class="container">
      <div class="cta" v-reveal>
        <div>
          <h2>{{ title || $t('cta.title') }}</h2>
          <p>{{ text || $t('cta.text') }}</p>
        </div>
        <div class="btn-row">
          <RouterLink to="/quote" class="btn btn-dark">{{ $t('common.requestQuote') }} <i class="bi bi-arrow-right"></i></RouterLink>
          <a :href="wa()" target="_blank" rel="noopener" class="btn btn-line-dark"><i class="bi bi-whatsapp"></i> <span class="ltr">{{ c.site.whatsappLabel }}</span></a>
        </div>
      </div>
    </div>
  </section>
</template>
