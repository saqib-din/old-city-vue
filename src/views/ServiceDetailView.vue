<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { services, equipment, hirePlans, site, waLink, faqs } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import ServiceCard from '../components/ServiceCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const s = computed(() => services.find((x) => x.slug === route.params.slug))
const others = computed(() => services.filter((x) => x.slug !== route.params.slug))
const flow = ['Enquiry', 'Site & scope check', 'Quotation', 'Confirmation', 'Mobilisation', 'Work on site', 'Handover']
const uses = ['Truck loading', 'Bulk excavation', 'Trenching', 'Compaction', 'Demolition support', 'Stockpile work', 'Confined sites', 'Landscaping']

watchEffect(() => {
  if (s.value) document.title = `${s.value.name} in Dubai | ${site.name}`
})
</script>

<template>
  <NotFoundView v-if="!s" />
  <template v-else>
    <PageHero :img="s.hero" :eyebrow="s.tag" :title="s.name" :lead="s.short" :crumbs="[{ label: 'Services', to: '/services' }, { label: s.name }]">
      <div class="ph-facts"><span v-for="h in s.highlights" :key="h.t"><b>{{ h.n }}</b> {{ h.t }}</span></div>
    </PageHero>

    <section class="section">
      <div class="container split">
        <div>
          <SectionHead eyebrow="Overview" title="What we" accent="deliver." />
          <p style="font-size:1.06rem;margin-bottom:24px" v-reveal>{{ s.overview }}</p>
          <div class="chips" v-reveal><span v-for="f in s.features" :key="f"><i class="bi bi-check2"></i> {{ f }}</span></div>
          <div class="btn-row" style="margin-top:30px" v-reveal>
            <a :href="waLink(`Hello Old City, I need ${s.name}.`)" target="_blank" rel="noopener" class="btn btn-primary"><i class="bi bi-whatsapp"></i> Discuss my project</a>
            <a :href="'tel:' + site.phones[0].href" class="btn btn-outline"><i class="bi bi-telephone"></i> {{ site.phones[0].label }}</a>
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
          <SectionHead eyebrow="Rental fleet" title="Machines" accent="available now." />
          <div class="grid g3">
            <article v-for="(e, i) in equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
              <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
              <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>Weight</small>{{ e.weight }}</span><span><small>Spec</small>{{ e.spec }}</span></div></div>
            </article>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <SectionHead center eyebrow="Hire periods" title="Daily, weekly" accent="or monthly." sub="Every hire includes a certified operator, third-party inspection and CPM insurance. Bare hire on request." />
          <div class="plans">
            <div v-for="(h, i) in hirePlans" :key="h.t" class="plan" :class="{ hot: h.hot }" v-reveal="i">
              <span v-if="h.hot" class="plan-tag">Most popular</span>
              <h3>{{ h.t }}</h3><b>{{ h.d }}</b><small>{{ h.note }}</small>
              <ul><li><i class="bi bi-check2"></i>Certified operator</li><li><i class="bi bi-check2"></i>Third-party inspected</li><li><i class="bi bi-check2"></i>CPM insured</li></ul>
              <a :href="waLink(`Hello Old City, I want ${h.t.toLowerCase()} equipment hire.`)" target="_blank" rel="noopener" class="btn" :class="h.hot ? 'btn-primary' : 'btn-outline'">Get hire rate</a>
            </div>
          </div>
          <div class="chips" style="justify-content:center;margin-top:40px" v-reveal><span v-for="u in uses" :key="u"><i class="bi bi-gear"></i> {{ u }}</span></div>
        </div>
      </section>
    </template>

    <section class="section" :class="{ alt: !s.rental }">
      <div class="container">
        <SectionHead center eyebrow="How it works" title="From enquiry to" accent="handover." />
        <ol class="flow"><li v-for="(f, i) in flow" :key="f" v-reveal="i % 4"><em>{{ String(i + 1).padStart(2, '0') }}</em>{{ f }}</li></ol>
      </div>
    </section>

    <section class="section" :class="{ alt: s.rental }">
      <div class="container">
        <SectionHead center eyebrow="FAQ" title="Common" accent="questions." />
        <FaqList :items="faqs.filter((f) => f.cat !== 'Materials').slice(0, 5)" />
      </div>
    </section>

    <section class="section tight" :class="{ alt: s.rental }">
      <div class="container">
        <div class="sec-row"><div class="sec-head"><div class="eyebrow">More</div><h2>Other <span class="accent">services</span></h2></div></div>
        <div class="svc-grid three"><ServiceCard v-for="(o, i) in others" :key="o.slug" :s="o" :index="services.indexOf(o)" :delay="i" /></div>
      </div>
    </section>

    <CtaBand pad />
  </template>
</template>
