<script setup>
import { ref, computed, onMounted } from 'vue'
import { site, materials, services, trucks, equipment, faqs, yards, truckBans, deliveryAreas, waLink } from '../data/site'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import ServiceCard from '../components/ServiceCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import QuoteTool from '../components/QuoteTool.vue'

// hero video
const video = ref(null)
const playing = ref(true)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
onMounted(() => { if (reduced && video.value) { video.value.pause(); playing.value = false } })
function toggleVideo() {
  const v = video.value
  if (!v) return
  if (v.paused) { v.play(); playing.value = true } else { v.pause(); playing.value = false }
}

const tab = ref('sand')
const shown = computed(() => materials.filter((m) => m.cat === tab.value))

const points = [
  { t: 'Washed and screened in-house', d: 'Sand is washed at our Ras Al Khor plant — not bought in and re-sold.' },
  { t: 'Crushed on site', d: 'Road base and aggregate from our own crusher, including recycled base from C&D waste.' },
  { t: 'Delivered by our own trucks', d: 'Pickups, 6-wheelers and 3-axle trailers — owned, operated and maintained in-house.' },
  { t: 'Certified operators', d: 'For every loader, excavator and compactor we put on your site.' }
]
const steps = [
  { t: 'Send the details', d: 'Material, quantity in m³ and delivery location — by WhatsApp, phone or the calculator.' },
  { t: 'Get a price', d: 'We confirm price, stock and a delivery slot the same day.' },
  { t: 'We load & deliver', d: 'Loaded at our yard and delivered on our own fleet, outside truck-ban hours.' },
  { t: 'Repeat supply', d: 'Scheduled daily deliveries for ongoing projects — up to 2,700 m³ a day.' }
]
const bans = truckBans.map((b) => {
  const [s, e] = b.split('–').map((x) => x.trim().split(':').map(Number))
  const a = s[0] + s[1] / 60, z = e[0] + e[1] / 60
  return { label: b, left: (a / 24) * 100, width: ((z - a) / 24) * 100 }
})
</script>

<template>
  <!-- HERO with background video -->
  <section class="hero">
    <div class="hero-media">
      <video ref="video" autoplay muted loop playsinline preload="auto" poster="/img/plant-1.jpg">
        <source src="/media/hero.webm" type="video/webm" />
      </video>
    </div>
    <div class="shade"></div>
    <button class="video-toggle" type="button" :aria-label="playing ? 'Pause video' : 'Play video'" @click="toggleVideo">
      <i class="bi" :class="playing ? 'bi-pause-fill' : 'bi-play-fill'"></i>
    </button>

    <div class="container hero-center">
      <div class="eyebrow enter" style="--d:0">Sand · Gravel · Road Base · Excavation</div>
      <h1 class="enter" style="--d:1">Sand, gravel &amp; road base <span>supplier in Dubai.</span></h1>
      <p class="lead enter" style="--d:2">Washed beach, black, red and silica sand, road base and crushed aggregate across Dubai and Sharjah — delivered on our own tipper fleet in <b>3, 20 and 45 m³</b> loads.</p>
      <div class="btn-row enter" style="--d:3">
        <RouterLink to="/quote" class="btn btn-primary">Get a price <i class="bi bi-arrow-right"></i></RouterLink>
        <RouterLink to="/products" class="btn btn-glass">Explore materials</RouterLink>
      </div>
      <div class="hero-points enter" style="--d:4">
        <span><i class="bi bi-check-circle-fill"></i> Same-day pricing</span>
        <span><i class="bi bi-check-circle-fill"></i> Own plant &amp; fleet</span>
        <span><i class="bi bi-check-circle-fill"></i> {{ deliveryAreas.join(' · ') }}</span>
      </div>
      <div class="scroll-cue enter" style="--d:6" aria-hidden="true"></div>
    </div>

    <div class="hero-stats">
      <div class="container">
        <div class="hs"><b><span v-count="2700"></span><em> m³</em></b><small>Supplied per day</small></div>
        <div class="hs"><b><span v-count="50"></span><em>+</em></b><small>Projects delivered</small></div>
        <div class="hs"><b><span v-count="30"></span><em>+</em></b><small>Marine &amp; beach projects</small></div>
        <div class="hs"><b><span v-count="15"></span><em>+</em></b><small>Machines in the fleet</small></div>
      </div>
    </div>
  </section>

  <!-- MATERIALS -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead eyebrow="Our materials" title="Every grade your site needs," accent="from one yard." sub="Washed and screened sand, quarry and recycled road base, crushed aggregate and decorative gravel." />
        <div class="tabs" role="tablist">
          <button role="tab" :class="{ on: tab === 'sand' }" @click="tab = 'sand'">Sand <small>6</small></button>
          <button role="tab" :class="{ on: tab === 'aggregate' }" @click="tab = 'aggregate'">Road base &amp; aggregate <small>4</small></button>
        </div>
      </div>
      <Transition name="fade" mode="out-in">
        <div :key="tab" class="mat-grid">
          <ProductCard v-for="(p, i) in shown" :key="p.slug" :p="p" :delay="i % 3" />
        </div>
      </Transition>
    </div>
  </section>

  <!-- ABOUT / WHY -->
  <section class="section alt">
    <div class="container split">
      <div class="collage" v-reveal>
        <img src="/img/plant-2.jpg" alt="Washing and screening plant in Ras Al Khor" loading="lazy" />
        <img src="/img/plant-5.jpg" alt="Wheel loader at the yard" loading="lazy" />
        <img src="/img/plant-6.jpg" alt="Stockpiles of washed sand" loading="lazy" />
        <div class="collage-badge"><b>2015</b><small>Group since</small></div>
      </div>
      <div>
        <SectionHead eyebrow="Why Old City" title="A supplier," accent="not a trader." sub="Because the plant, trucks and machines are ours, you get consistent material, honest pricing and deliveries that don’t depend on anyone else." />
        <ol class="num-list">
          <li v-for="(p, i) in points" :key="p.t" v-reveal="i"><em>0{{ i + 1 }}</em><div><b>{{ p.t }}</b><span>{{ p.d }}</span></div></li>
        </ol>
        <div class="btn-row">
          <RouterLink to="/about" class="btn btn-primary">About the company</RouterLink>
          <RouterLink to="/fleet" class="btn btn-outline">Our fleet</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead eyebrow="Contracting services" title="More than material —" accent="we put it in place." />
        <RouterLink to="/services" class="btn btn-outline" v-reveal>All services <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="svc-grid">
        <ServiceCard v-for="(s, i) in services" :key="s.slug" :s="s" :index="i" :delay="i" />
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section alt">
    <div class="container">
      <SectionHead center eyebrow="How ordering works" title="From enquiry to" accent="delivery in four steps." />
      <div class="process">
        <div v-for="(s, i) in steps" :key="s.t" class="pr-step" v-reveal="i"><div class="pr-dot">0{{ i + 1 }}</div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
      </div>
    </div>
  </section>

  <!-- CALCULATOR -->
  <section class="section" id="calculator">
    <div class="container">
      <SectionHead center eyebrow="Truck calculator" title="How many trucks" accent="do you need?" sub="Choose a material and quantity — we work out the load plan and send it to our team." />
      <QuoteTool />
    </div>
  </section>

  <!-- FLEET -->
  <section class="section alt">
    <div class="container">
      <div class="sec-row">
        <SectionHead eyebrow="Transport fleet" title="Three truck sizes," accent="all our own." />
        <RouterLink to="/fleet" class="btn btn-outline" v-reveal>Fleet &amp; equipment <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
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

  <!-- EQUIPMENT -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead eyebrow="Plant hire" title="Heavy equipment," accent="with or without operator." sub="Daily, weekly and monthly hire · certified operators · third-party inspected · CPM insured." />
        <RouterLink to="/services/equipment-rental" class="btn btn-outline" v-reveal>Hire rates <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="grid g3">
        <article v-for="(e, i) in equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
          <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
          <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>Weight</small>{{ e.weight }}</span><span><small>Spec</small>{{ e.spec }}</span></div></div>
        </article>
      </div>
    </div>
  </section>

  <!-- FEATURED PROJECT -->
  <section class="section tight">
    <div class="container">
      <div class="banner" v-reveal>
        <img src="/img/eq-wa380.jpg" alt="Wheel loader on a Dubai beach project" loading="lazy" />
        <div class="banner-in">
          <div class="eyebrow">Selected project</div>
          <h2>Beach nourishment at <span>Bluewaters Island</span></h2>
          <p>Sand supply and profiling on the beach in front of Ain Dubai — one of more than 30 marine projects for five-star hotels, island resorts and events.</p>
          <div class="banner-stats">
            <div><b>30+</b><small>Marine projects</small></div>
            <div><b>FIFA</b><small>Beach Soccer World Cup</small></div>
          </div>
          <RouterLink to="/services/beach-profiling" class="btn btn-primary">Beach profiling service <i class="bi bi-arrow-right"></i></RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- DELIVERY -->
  <section class="section">
    <div class="container">
      <SectionHead eyebrow="Yards & delivery" title="Two yards serving" accent="Dubai, Jebel Ali & Sharjah." />
      <div class="grid g2" style="margin-bottom:24px">
        <a v-for="(y, i) in yards" :key="y.name" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
          <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">Get directions <i class="bi bi-arrow-up-right"></i></span></div>
        </a>
      </div>
      <div class="card hours" v-reveal>
        <h3><i class="bi bi-sign-stop-fill"></i> Dubai heavy-truck restricted hours</h3>
        <div class="day">
          <span v-for="b in bans" :key="b.label" class="ban" :style="{ left: b.left + '%', width: b.width + '%' }"></span>
          <span v-for="h in [0, 6, 12, 18, 24]" :key="h" class="hr" :class="{ first: h === 0, last: h === 24, mid: h === 6 || h === 18 }" :style="{ left: (h / 24) * 100 + '%' }">{{ String(h).padStart(2, '0') }}:00</span>
        </div>
        <div class="legend"><span><i></i> Delivery window</span><span><i class="r"></i> Restricted: {{ truckBans.join(', ') }}</span></div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section alt">
    <div class="container">
      <div class="faq-split">
        <div class="faq-side">
          <SectionHead eyebrow="FAQ" title="Questions before" accent="you order?" sub="Quick answers on grades, minimum orders, delivery and truck sizes." />
          <div class="help-card" v-reveal>
            <h3>Still not sure?</h3>
            <p>Send your drawing or BOQ — our team will tell you the right grade and quantity.</p>
            <div class="btn-row">
              <a :href="waLink()" target="_blank" rel="noopener" class="btn btn-dark btn-sm"><i class="bi bi-whatsapp"></i> WhatsApp us</a>
              <RouterLink to="/faq" class="btn btn-line-dark btn-sm">All questions</RouterLink>
            </div>
          </div>
        </div>
        <FaqList :items="faqs.slice(0, 6)" />
      </div>
    </div>
  </section>

  <CtaBand pad />
</template>
