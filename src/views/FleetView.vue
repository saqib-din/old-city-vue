<script setup>
import { useContent, useWa } from '../data/content'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import CtaBand from '../components/CtaBand.vue'
const c = useContent()
const wa = useWa()
</script>

<template>
  <PageHero img="plant-6" :eyebrow="$t('fleet.hero.eyebrow')" :title="$t('fleet.hero.title')" :accent="$t('fleet.hero.accent')" :lead="$t('fleet.hero.lead')" :crumbs="[{ label: $t('nav.fleet') }]">
    <div class="ph-facts">
      <span><b>3</b> {{ $t('fleet.facts.classes') }}</span>
      <span><b>{{ c.equipment.length }}</b> {{ $t('fleet.facts.rental') }}</span>
      <span><b class="ltr">15+</b> {{ $t('fleet.facts.group') }}</span>
      <span><b class="ltr">10 h</b> {{ $t('fleet.facts.shifts') }}</span>
    </div>
  </PageHero>

  <section class="section">
    <div class="container">
      <SectionHead :eyebrow="$t('fleet.trucks.eyebrow')" :title="$t('fleet.trucks.title')" :accent="$t('fleet.trucks.accent')" />
      <div class="grid g3">
        <article v-for="(t, i) in c.trucks" :key="t.key" class="truck" v-reveal="i">
          <div class="truck-img">
            <div><img :src="t.img" :alt="t.name" loading="lazy" /></div>
            <span class="m3-badge"><b>{{ t.m3 }}</b><small>m³</small></span>
          </div>
          <div class="truck-body">
            <h3>{{ t.name }}</h3><small>{{ t.model }}</small>
            <div class="scale" role="img" :aria-label="$t('common.scaleLabel', { n: t.m3 })"><i v-for="n in 15" :key="n" :class="{ on: n <= t.m3 / 3 }"></i></div>
            <p><i class="bi" :class="t.icon || 'bi-truck'"></i> {{ t.best }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead :eyebrow="$t('fleet.eq.eyebrow')" :title="$t('fleet.eq.title')" :accent="$t('fleet.eq.accent')" :sub="$t('fleet.eq.sub')" />
      <div class="grid g3" style="margin-bottom:30px">
        <article v-for="(e, i) in c.equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
          <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
          <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>{{ $t('common.weight') }}</small>{{ e.weight }}</span><span><small>{{ $t('common.spec') }}</small>{{ e.spec }}</span></div></div>
        </article>
      </div>
      <div class="tbl" v-reveal>
        <table>
          <thead><tr><th>{{ $t('fleet.table.machine') }}</th><th>{{ $t('fleet.table.type') }}</th><th>{{ $t('fleet.table.class') }}</th><th>{{ $t('fleet.table.spec') }}</th><th><span class="sr-only">{{ $t('common.hire') }}</span></th></tr></thead>
          <tbody>
            <tr v-for="e in c.equipment" :key="e.name">
              <td><b>{{ e.name }}</b></td><td>{{ e.type }}</td><td>{{ e.weight }}</td><td>{{ e.spec }}</td>
              <td><a :href="wa('wa.hireMachine', { name: e.name })" target="_blank" rel="noopener">{{ $t('common.hire') }} <i class="bi bi-arrow-right"></i></a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead center :eyebrow="$t('fleet.plans.eyebrow')" :title="$t('fleet.plans.title')" :accent="$t('fleet.plans.accent')" />
      <div class="plans">
        <div v-for="(h, i) in c.hirePlans" :key="i" class="plan" :class="{ hot: h.hot }" v-reveal="i">
          <span v-if="h.hot" class="plan-tag">{{ $t('common.mostPopular') }}</span>
          <h3>{{ h.t }}</h3><b>{{ h.d }}</b><small>{{ h.note }}</small>
          <ul><li><i class="bi bi-check2"></i>{{ $t('common.certifiedOperator') }}</li><li><i class="bi bi-check2"></i>{{ $t('common.thirdPartyInspected') }}</li><li><i class="bi bi-check2"></i>{{ $t('common.cpmInsured') }}</li></ul>
          <a :href="wa('wa.hirePlan', { plan: h.t })" target="_blank" rel="noopener" class="btn" :class="h.hot ? 'btn-primary' : 'btn-outline'">{{ $t('common.getHireRate') }}</a>
        </div>
      </div>
    </div>
  </section>

  <CtaBand :title="$t('fleet.ctaTitle')" :text="$t('fleet.ctaText')" />
</template>
