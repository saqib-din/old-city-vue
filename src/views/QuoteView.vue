<script setup>
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import PageHero from '../components/PageHero.vue'
import QuoteTool from '../components/QuoteTool.vue'
const route = useRoute()
const { t } = useI18n()
const c = useContent()
const wa = useWa()
</script>

<template>
  <PageHero img="plant-5" :eyebrow="$t('quote.hero.eyebrow')" :title="$t('quote.hero.title')" :accent="$t('quote.hero.accent')" :lead="$t('quote.hero.lead')" :crumbs="[{ label: $t('common.getPrice') }]" />
  <section class="section">
    <div class="container">
      <QuoteTool :material="String(route.query.m || '')" />
      <div class="grid g3" style="margin-top:40px">
        <a :href="wa()" target="_blank" rel="noopener" class="card qc" v-reveal><span class="icon-box"><i class="bi bi-whatsapp"></i></span><h3>{{ $t('common.whatsapp') }}</h3><p class="ltr">{{ c.site.whatsappLabel }}</p></a>
        <a :href="'tel:' + c.site.phones[0].href" class="card qc" v-reveal="1"><span class="icon-box"><i class="bi bi-telephone"></i></span><h3>{{ $t('common.callUs') }}</h3><p class="ltr">{{ c.site.phones[0].label }}</p></a>
        <a :href="'mailto:' + c.site.email + '?subject=' + encodeURIComponent(t('wa.boqSubject'))" class="card qc" v-reveal="2"><span class="icon-box"><i class="bi bi-file-earmark-spreadsheet"></i></span><h3>{{ $t('quote.boq') }}</h3><p>{{ $t('quote.boqSub') }}</p></a>
      </div>
    </div>
  </section>
</template>
