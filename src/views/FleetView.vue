<script setup>
import { trucks, equipment, hirePlans, waLink } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <PageHero img="/img/fleet-trailer.jpg" eyebrow="Fleet & equipment" title="Owned, operated and" accent="maintained in-house." lead="Tipper trucks for every load size and a heavy-equipment fleet for excavation, loading, levelling and compaction." :crumbs="[{ label: 'Fleet' }]">
    <div class="ph-facts">
      <span><b>3</b> truck classes</span>
      <span><b>6</b> rental machines</span>
      <span><b>15+</b> machines in the group</span>
      <span><b>10 h</b> shifts</span>
    </div>
  </PageHero>

  <section class="section">
    <div class="container">
      <SectionHead eyebrow="Transport fleet" title="3, 20 or 45 m³" accent="per load." />
      <div class="grid g3">
        <article v-for="(t, i) in trucks" :key="t.key" class="truck" v-reveal="i">
          <div class="truck-img">
            <div><img :src="t.img" :alt="t.name" loading="lazy" /></div>
            <span class="m3-badge"><b>{{ t.m3 }}</b><small>m³</small></span>
          </div>
          <div class="truck-body">
            <h3>{{ t.name }}</h3><small>{{ t.model }}</small>
            <div class="scale" :aria-label="t.m3 + ' of 45 cubic metres'"><i v-for="n in 15" :key="n" :class="{ on: n <= t.m3 / 3 }"></i></div>
            <p><i class="bi" :class="t.icon || 'bi-truck'"></i> {{ t.best }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead eyebrow="Heavy equipment" title="Available bare" accent="or with operator." sub="Daily, weekly and monthly rates · certified operators · third-party inspection · CPM insurance." />
      <div class="grid g3" style="margin-bottom:30px">
        <article v-for="(e, i) in equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
          <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
          <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>Weight</small>{{ e.weight }}</span><span><small>Spec</small>{{ e.spec }}</span></div></div>
        </article>
      </div>
      <div class="tbl" v-reveal>
        <table>
          <thead><tr><th>Machine</th><th>Type</th><th>Class</th><th>Spec</th><th></th></tr></thead>
          <tbody>
            <tr v-for="e in equipment" :key="e.name">
              <td><b>{{ e.name }}</b></td><td>{{ e.type }}</td><td>{{ e.weight }}</td><td>{{ e.spec }}</td>
              <td><a :href="waLink(`Hello Old City, I want to hire the ${e.name}.`)" target="_blank" rel="noopener">Hire <i class="bi bi-arrow-right"></i></a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead center eyebrow="Hire periods" title="Pick your" accent="term." />
      <div class="plans">
        <div v-for="(h, i) in hirePlans" :key="h.t" class="plan" :class="{ hot: h.hot }" v-reveal="i">
          <span v-if="h.hot" class="plan-tag">Most popular</span>
          <h3>{{ h.t }}</h3><b>{{ h.d }}</b><small>{{ h.note }}</small>
          <ul><li><i class="bi bi-check2"></i>Certified operator</li><li><i class="bi bi-check2"></i>Third-party inspected</li><li><i class="bi bi-check2"></i>CPM insured</li></ul>
          <a :href="waLink(`Hello Old City, I want ${h.t.toLowerCase()} equipment hire.`)" target="_blank" rel="noopener" class="btn" :class="h.hot ? 'btn-primary' : 'btn-outline'">Get hire rate</a>
        </div>
      </div>
    </div>
  </section>

  <CtaBand title="Need a machine" accent="tomorrow morning?" text="Tell us the machine, the site and how long — we confirm availability and rate the same day." />
</template>
