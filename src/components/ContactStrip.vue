<script setup>
// Quick-contact cards shown as their own section just above the footer on every public page.
import { useContent, useWa } from '../data/content'
const c = useContent()
const wa = useWa()
</script>

<template>
  <section class="contact-strip" :aria-label="$t('footer.contact')">
    <div class="container">
      <div class="cs-grid">
        <a :href="'tel:' + c.site.phones[0].href" class="cs-card" v-reveal="0">
          <span class="cs-ic"><i class="bi bi-telephone-fill"></i></span>
          <span class="cs-txt"><small>{{ $t('footer.callYard') }}</small><b class="ltr">{{ c.site.phones[0].label }}</b></span>
          <i class="bi bi-arrow-up-right cs-go"></i>
        </a>
        <a :href="wa()" target="_blank" rel="noopener" class="cs-card" v-reveal="1">
          <span class="cs-ic wa"><i class="bi bi-whatsapp"></i></span>
          <span class="cs-txt"><small>{{ $t('footer.waQuote') }}</small><b class="ltr">{{ c.site.whatsappLabel }}</b></span>
          <i class="bi bi-arrow-up-right cs-go"></i>
        </a>
        <RouterLink to="/contact" class="cs-card" v-reveal="2">
          <span class="cs-ic"><i class="bi bi-geo-alt-fill"></i></span>
          <span class="cs-txt"><small>{{ $t('footer.visit') }}</small><b>{{ c.site.addressShort }}</b></span>
          <i class="bi bi-arrow-up-right cs-go"></i>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
