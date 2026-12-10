<script setup>
import { site, group, yards } from '../data/site'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import CtaBand from '../components/CtaBand.vue'

const what = [
  { icon: 'bi-layers', t: 'Material supply', d: 'Ten grades of sand, road base and aggregate from our own wash plant and crushers.', to: '/products' },
  { icon: 'bi-cone-striped', t: 'Excavation & earthworks', d: 'Excavation, back-filling, compaction and temporary roads with our own fleet.', to: '/services/excavation' },
  { icon: 'bi-water', t: 'Beach development', d: 'Beach nourishment and profiling for hotels, island resorts and events.', to: '/services/beach-profiling' },
  { icon: 'bi-recycle', t: 'Recycling', d: 'Construction & demolition waste turned into recycled road base and aggregate.', to: '/products/recycled-road-base' }
]
const timeline = [
  { y: '2015', t: 'Group founded in Dubai', d: 'Material supply and contracting begins from Ras Al Khor.' },
  { y: '2021', t: 'Old City Sand Washing', d: 'Our own sand washing plant opens in Ras Al Khor Industrial Area 1.' },
  { y: 'Today', t: '50+ projects delivered', d: 'Over 30 of them marine, with 1,800 – 2,700 m³ supplied every day.' }
]
</script>

<template>
  <PageHero img="/img/plant-2.jpg" eyebrow="About us" title="Built on our own" accent="plant, trucks & machines." lead="Old City Sand Washing LLC supplies sand, gravel and road base across Dubai, Jebel Ali and Sharjah — as part of a group operating since 2015." :crumbs="[{ label: 'About' }]" />

  <section class="section" style="padding-bottom:0">
    <div class="container">
      <div class="stats-band" v-reveal>
        <div class="stat"><b><span v-count:plain="2015"></span></b><small>Group established</small></div>
        <div class="stat"><b><span v-count="50"></span><em>+</em></b><small>Projects delivered</small></div>
        <div class="stat"><b><span v-count="30"></span><em>+</em></b><small>Marine projects</small></div>
        <div class="stat"><b><span v-count="15"></span><em>+</em></b><small>Earthmoving machines</small></div>
        <div class="stat"><b><span v-count="100"></span><em>+</em></b><small>C&amp;D trucks received daily</small></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="media-frame" v-reveal>
        <img src="/img/plant-4.jpg" alt="Crushing and screening plant" loading="lazy" />
        <img class="media-inset" src="/img/plant-6.jpg" alt="Wheel loader at our yard" loading="lazy" />
        <div class="media-badge"><b>2,700 m³</b><small>Supplied per day</small></div>
      </div>
      <div>
        <SectionHead eyebrow="Who we are" title="A Dubai supplier that" accent="owns the whole chain." />
        <p style="margin-bottom:16px" v-reveal><b style="color:var(--heading)">Old City Sand Washing LLC</b> runs a sand washing plant in Ras Al Khor Industrial Area 1, Dubai. Together with our group companies we operate crushers, a tipper fleet and heavy equipment — so material is produced, loaded and delivered by one team.</p>
        <p style="margin-bottom:26px" v-reveal>Every day we receive more than 100 trucks of construction &amp; demolition waste and supply between 1,800 and 2,700 m³ of material — roughly 40 to 60 three-axle trailers.</p>
        <div class="grid g2" style="gap:14px" v-reveal>
          <div class="card" style="padding:18px"><b style="color:var(--heading)">License {{ site.license }}</b><p>Reg No {{ site.reg }}</p></div>
          <div class="card" style="padding:18px"><b style="color:var(--heading)">Two yards</b><p>Ras Al Khor · Al Sajaa</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center eyebrow="What we do" title="Four lines of" accent="work." />
      <div class="grid g4">
        <RouterLink v-for="(w, i) in what" :key="w.t" :to="w.to" class="card" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="w.icon"></i></span><h3>{{ w.t }}</h3><p>{{ w.d }}</p>
          <span class="link-arrow" style="margin-top:14px">Learn more <i class="bi bi-arrow-right"></i></span>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid g2">
      <div class="card" style="padding:36px" v-reveal>
        <div class="eyebrow">Mission</div>
        <h3 style="font-size:1.4rem;margin-bottom:10px">Dependable material, delivered when the site needs it.</h3>
        <p>To supply consistent, tested sand and aggregates at fair prices — using our own plant, fleet and operators so contractors can plan with confidence.</p>
      </div>
      <div class="card" style="padding:36px" v-reveal="1">
        <div class="eyebrow">Vision</div>
        <h3 style="font-size:1.4rem;margin-bottom:10px">Leading sustainable material supply in the UAE.</h3>
        <p>To grow the recycling of construction waste into quality materials, reducing landfill and supporting a greener Dubai.</p>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center eyebrow="Our journey" title="From one yard" accent="to a group." />
      <div class="tl">
        <div v-for="(t, i) in timeline" :key="t.y" class="tl-i" v-reveal="i"><b>{{ t.y }}</b><h3>{{ t.t }}</h3><p>{{ t.d }}</p></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead center eyebrow="Part of a group" title="Four companies," accent="one team." />
      <div class="grid g4">
        <div v-for="(g, i) in group" :key="g.name" class="card grp-i" :class="{ self: g.self }" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="g.icon"></i></span>
          <b>{{ g.name }}</b><small>{{ g.note }}</small>
          <div v-if="g.self"><span class="self-tag">You are here</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section tight">
    <div class="container grid g2">
      <a v-for="(y, i) in yards" :key="y.name" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
        <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
        <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">Get directions <i class="bi bi-arrow-up-right"></i></span></div>
      </a>
    </div>
  </section>

  <CtaBand />
</template>
