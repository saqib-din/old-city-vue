<script setup>
import { site } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import CtaBand from '../components/CtaBand.vue'

const values = [
  { icon: 'bi-recycle', t: 'Sustainability', d: 'We turn construction waste into usable materials, reducing landfill and supporting a greener Dubai.' },
  { icon: 'bi-award-fill', t: 'Quality', d: 'Every product is processed for strength, durability and consistency to meet the highest material standards.' },
  { icon: 'bi-clock-history', t: 'Reliability', d: 'Timely, dependable delivery with a modern fleet keeps your projects moving on schedule.' },
  { icon: 'bi-shield-check', t: 'Compliance', d: `Licensed and registered — Trade License ${site.license}, Registration ${site.reg}.` }
]
const steps = [
  { n: '01', t: 'Collect & Sort', d: 'Construction waste is collected and sorted for processing.' },
  { n: '02', t: 'Wash & Grade', d: 'Material is washed, screened and graded into sands and aggregates.' },
  { n: '03', t: 'Deliver', d: 'Quality-checked product is loaded and delivered across the UAE.' }
]
</script>

<template>
  <PageHero eyebrow="About Us" title="A Dubai Recycling Company" accent="Built on Reliability" lead="Since 2021 we have been converting construction waste into high-quality sands and aggregates for projects across the UAE." :crumbs="[{ label: 'About Us' }]" />

  <section style="padding-top:30px">
    <div class="wrap split">
      <div class="media" v-reveal><img src="/media/facility.jpg" alt="Old City Sand Washing Facility" loading="lazy" /></div>
      <div>
        <div class="eyebrow" v-reveal>Our Story</div>
        <h2 class="h2" v-reveal="1">Transforming Waste Into <span class="grad">Quality Materials</span></h2>
        <p class="muted" style="margin-bottom:16px" v-reveal="2"><b style="color:#fff">OLD CITY SAND WASHING LLC</b> is a leading recycling and construction materials company based in Dubai, Ras Al Khor Industrial Area 1. Founded in {{ site.founded }}, we specialise in converting construction waste into black, white and red sands, road base and aggregates.</p>
        <p class="muted" style="margin-bottom:24px" v-reveal="2">We are committed to sustainability, timely delivery and the highest material standards across the UAE.</p>
        <div class="grid g2" style="gap:14px" v-reveal="3">
          <div class="pill"><i class="bi bi-building-check"></i><div><b>Est. {{ site.founded }}</b><small>Ras Al Khor Ind. Area 1</small></div></div>
          <div class="pill"><i class="bi bi-patch-check"></i><div><b>License {{ site.license }}</b><small>Reg No: {{ site.reg }}</small></div></div>
        </div>
      </div>
    </div>
  </section>

  <section style="padding-top:20px">
    <div class="wrap grid g2">
      <div class="card" v-reveal>
        <div class="icon"><i class="bi bi-bullseye"></i></div>
        <h3>Our Mission</h3>
        <p>To lead the region in sustainable construction material recycling by delivering premium, eco-friendly sand products to support Dubai’s greener future.</p>
      </div>
      <div class="card" v-reveal="1">
        <div class="icon"><i class="bi bi-eye-fill"></i></div>
        <h3>Our Promise</h3>
        <p>Consistent quality, honest communication and on-time delivery — so every builder who works with us can rely on their supply.</p>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <SectionHead eyebrow="What We Stand For" title="Our" accent="Core Values" />
      <div class="grid g4">
        <div v-for="(v, i) in values" :key="v.t" class="card" v-reveal="i"><div class="icon"><i class="bi" :class="v.icon"></i></div><h3>{{ v.t }}</h3><p>{{ v.d }}</p></div>
      </div>
    </div>
  </section>

  <section style="padding-top:0">
    <div class="wrap">
      <SectionHead eyebrow="How We Work" title="From Waste to" accent="Delivered Material" />
      <div class="grid g3">
        <div v-for="(s, i) in steps" :key="s.n" class="card step" v-reveal="i"><div class="num">{{ s.n }}</div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
      </div>
    </div>
  </section>

  <section style="padding:70px 0">
    <div class="wrap"><div class="card flat" style="padding:50px 30px">
      <div class="grid g4">
        <div class="metric" v-reveal><div class="stat-num grad">{{ site.founded }}</div><p>Year Founded</p></div>
        <div class="metric" v-reveal="1"><div class="stat-num grad">6</div><p>Core Materials &amp; Services</p></div>
        <div class="metric" v-reveal="2"><div class="stat-num grad">UAE</div><p>Wide Delivery Coverage</p></div>
        <div class="metric" v-reveal="3"><div class="stat-num grad">{{ site.license }}</div><p>Trade License No.</p></div>
      </div>
    </div></div>
  </section>

  <CtaBand title="Let’s Supply Your" accent="Next Project." />
</template>
