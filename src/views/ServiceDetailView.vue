<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import { applyMeta } from '../router'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import ServiceCard from '../components/ServiceCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const { t, tm, rt } = useI18n()
const route = useRoute()
const c = useContent()
const wa = useWa()
const s = computed(() => c.value.findService(route.params.slug))
const others = computed(() => c.value.services.filter((x) => x.slug !== route.params.slug))
const flow = computed(() => tm('service.flow').map((x) => rt(x)))
const uses = computed(() => tm('service.uses').map((x) => rt(x)))
const faqs = computed(() => c.value.faqs.filter((f) => f.cat !== 'Materials').slice(0, 5))
const indexOf = (o) => c.value.services.findIndex((x) => x.slug === o.slug)

watchEffect(() => {
  if (route.name !== 'service') return
  applyMeta(route, s.value ? t('meta.serviceTitle', { name: s.value.name }) : t('meta.titles.notfound'))
})
</script>

<template>
  <NotFoundView v-if="!s" />
  <template v-else>
    <PageHero :img="s.cover || 'plant-3'" :eyebrow="s.tag" :title="s.name" :lead="s.short" :crumbs="[{ label: $t('nav.services'), to: '/services' }, { label: s.name }]">
      <div class="ph-facts"><span v-for="(h, i) in s.highlights" :key="i"><b>{{ h.n }}</b> {{ h.t }}</span></div>
    </PageHero>

    <section class="section">
      <div class="container split">
        <div>
          <SectionHead :eyebrow="$t('service.overview')" :title="$t('service.whatWe')" :accent="$t('service.deliver')" />
          <p style="font-size:1.06rem;margin-bottom:24px" v-reveal>{{ s.overview }}</p>
          <div class="chips" v-reveal><span v-for="f in s.features" :key="f"><i class="bi bi-check2"></i> {{ f }}</span></div>
          <div class="btn-row" style="margin-top:30px" v-reveal>
            <a :href="wa('wa.service', { name: s.name })" target="_blank" rel="noopener" class="btn btn-primary"><i class="bi bi-whatsapp"></i> {{ $t('service.discuss') }}</a>
            <a :href="'tel:' + c.site.phones[0].href" class="btn btn-outline"><i class="bi bi-telephone"></i> <span class="ltr">{{ c.site.phones[0].label }}</span></a>
          </div>
        </div>
        <div class="media-frame" v-reveal>
          <img :src="s.hero" :alt="s.name" loading="lazy" />
          <div class="media-badge"><b>{{ s.highlights[0].n }}</b><small>{{ s.highlights[0].t }}</small></div>
        </div>
      </div>
    </section>

    <template v-if="s.rental">
      <section class="section alt">
        <div class="container">
          <SectionHead :eyebrow="$t('service.fleetEyebrow')" :title="$t('service.fleetTitle')" :accent="$t('service.fleetAccent')" />
          <div class="grid g3">
            <article v-for="(e, i) in c.equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
              <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
              <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>{{ $t('common.weight') }}</small>{{ e.weight }}</span><span><small>{{ $t('common.spec') }}</small>{{ e.spec }}</span></div></div>
            </article>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <SectionHead center :eyebrow="$t('service.hireEyebrow')" :title="$t('service.hireTitle')" :accent="$t('service.hireAccent')" :sub="$t('service.hireSub')" />
          <div class="plans">
            <div v-for="(h, i) in c.hirePlans" :key="i" class="plan" :class="{ hot: h.hot }" v-reveal="i">
              <span v-if="h.hot" class="plan-tag">{{ $t('common.mostPopular') }}</span>
              <h3>{{ h.t }}</h3><b>{{ h.d }}</b><small>{{ h.note }}</small>
              <ul><li><i class="bi bi-check2"></i>{{ $t('common.certifiedOperator') }}</li><li><i class="bi bi-check2"></i>{{ $t('common.thirdPartyInspected') }}</li><li><i class="bi bi-check2"></i>{{ $t('common.cpmInsured') }}</li></ul>
              <a :href="wa('wa.hirePlan', { plan: h.t })" target="_blank" rel="noopener" class="btn" :class="h.hot ? 'btn-primary' : 'btn-outline'">{{ $t('common.getHireRate') }}</a>
            </div>
          </div>
          <div class="chips" style="justify-content:center;margin-top:40px" v-reveal><span v-for="u in uses" :key="u"><i class="bi bi-gear"></i> {{ u }}</span></div>
        </div>
      </section>
    </template>

    <section class="section" :class="{ alt: !s.rental }">
      <div class="container">
        <SectionHead center :eyebrow="$t('service.howEyebrow')" :title="$t('service.howTitle')" :accent="$t('service.howAccent')" />
        <ol class="flow"><li v-for="(f, i) in flow" :key="i" v-reveal="i % 4"><em>{{ String(i + 1).padStart(2, '0') }}</em>{{ f }}</li></ol>
      </div>
    </section>

    <section class="section" :class="{ alt: s.rental }">
      <div class="container">
        <SectionHead center :eyebrow="$t('service.faqEyebrow')" :title="$t('service.faqTitle')" :accent="$t('service.faqAccent')" />
        <FaqList :items="faqs" />
      </div>
    </section>

    <section class="section tight" :class="{ alt: s.rental }">
      <div class="container">
        <div class="sec-row"><div class="sec-head"><div class="eyebrow">{{ $t('service.more') }}</div><h2>{{ $t('service.other') }} <span class="accent">{{ $t('service.otherAccent') }}</span></h2></div></div>
        <div class="svc-grid three"><ServiceCard v-for="(o, i) in others" :key="o.slug" :s="o" :index="indexOf(o)" :delay="i" /></div>
      </div>
    </section>

    <CtaBand pad />
  </template>
</template>
