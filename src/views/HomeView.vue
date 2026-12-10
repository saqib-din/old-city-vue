<script setup>
import { site, products, faqs, waLink } from '../data/site'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import QuoteTool from '../components/QuoteTool.vue'

const marquee = ['Black Sand', 'White Sand', 'Red Sand', 'Road Base', '3/8 Aggregate', 'UAE-wide Delivery', 'Recycled & Eco-friendly', 'On-time Supply']
const why = [
  { icon: 'bi-recycle', t: 'Waste Into Value', d: 'Construction waste is washed, graded and reprocessed into usable sands and aggregates — less landfill, more value.' },
  { icon: 'bi-award-fill', t: 'Consistent Quality', d: 'Every batch is processed for strength, durability and a uniform texture you can rely on, load after load.' },
  { icon: 'bi-clock-history', t: 'On-Time Delivery', d: 'A modern fleet keeps your site supplied on schedule, so your crews never wait on material.' },
  { icon: 'bi-globe-europe-africa', t: 'Greener Dubai', d: 'Our mission is to lead the region in sustainable construction recycling and support Dubai’s greener future.' }
]
const steps = [
  { n: '01', t: 'Tell Us What You Need', d: 'Choose your material and quantity — via the quote tool, WhatsApp or a quick call.' },
  { n: '02', t: 'We Confirm & Schedule', d: 'Our team confirms availability, pricing and a delivery slot that fits your project timeline.' },
  { n: '03', t: 'Delivered On Time', d: 'Material arrives on site as promised, ready for your crews to work.' }
]
const flow = [
  'Construction waste is collected and sorted',
  'Washed, screened and graded into sands & aggregates',
  'Quality-checked and loaded on our fleet',
  'Delivered to your site, anywhere in the UAE'
]
</script>

<template>
  <!-- HERO -->
  <section class="hero">
    <div class="blob a"></div><div class="blob b"></div>
    <div class="wrap">
      <div class="eyebrow" v-reveal>Recycling &amp; Construction Materials · Dubai</div>
      <h1 v-reveal="1">Stop Settling for Raw Sand. Build With <span class="grad">Premium Recycled Sands &amp; Aggregates</span> Delivered Across the UAE.</h1>
      <p class="sub" v-reveal="2">Old City Sand Washing LLC transforms construction waste into high-quality black, white and red sands, road base and 3/8 aggregate — processed for strength, delivered on time, from Ras Al Khor Industrial Area 1.</p>
      <div class="hero-cta" v-reveal="3">
        <RouterLink to="/quote" class="btn btn-gold">Get a Free Quote <i class="bi bi-arrow-right"></i></RouterLink>
        <a :href="waLink()" target="_blank" rel="noopener" class="btn btn-ghost"><i class="bi bi-whatsapp"></i> Chat on WhatsApp</a>
      </div>
      <div class="trust" v-reveal="4">
        <span><i class="bi bi-patch-check-fill"></i> Licensed · No. {{ site.license }}</span>
        <span><i class="bi bi-recycle"></i> Sustainable Recycling</span>
        <span><i class="bi bi-truck"></i> UAE-wide Delivery</span>
        <span><i class="bi bi-calendar-check"></i> Since {{ site.founded }}</span>
      </div>

      <div class="video-frame" v-reveal>
        <div class="video-inner">
          <video autoplay muted loop playsinline preload="metadata" poster="/media/facility.jpg">
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
          <div class="video-badges">
            <span class="chip"><i class="bi bi-gear-wide-connected"></i> Heavy-duty processing</span>
            <span class="chip"><i class="bi bi-geo-alt-fill"></i> Ras Al Khor, Dubai</span>
            <span class="chip"><i class="bi bi-recycle"></i> Waste → Quality Sand</span>
          </div>
        </div>
      </div>

      <div class="hero-pills">
        <div class="pill" v-reveal><i class="bi bi-layers-fill"></i><div><b>6 Core Materials</b><small>Black, white, red sand, road base, aggregate &amp; delivery.</small></div></div>
        <div class="pill" v-reveal="1"><i class="bi bi-lightning-charge-fill"></i><div><b>Fast Quote on WhatsApp</b><small>Tell us material and quantity — we reply with pricing.</small></div></div>
        <div class="pill" v-reveal="2"><i class="bi bi-shield-check"></i><div><b>Verified &amp; Registered</b><small>Trade License {{ site.license }} · Reg No {{ site.reg }}.</small></div></div>
      </div>
    </div>
  </section>

  <!-- MARQUEE -->
  <div class="marquee" aria-hidden="true">
    <div class="track">
      <span v-for="(m, i) in [...marquee, ...marquee]" :key="i"><i class="bi bi-stars"></i> {{ m }}</span>
    </div>
  </div>

  <!-- WHY -->
  <section>
    <div class="wrap">
      <SectionHead eyebrow="The Smarter Choice" title="Why Builders Are Switching to" accent="Recycled Materials" sub="Inconsistent quality, unreliable trucks and project delays cost more than the material itself. We fix all three." />
      <div class="grid g4">
        <div v-for="(w, i) in why" :key="w.t" class="card" v-reveal="i">
          <div class="icon"><i class="bi" :class="w.icon"></i></div><h3>{{ w.t }}</h3><p>{{ w.d }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PRODUCTS -->
  <section>
    <div class="blob b" style="top:60px"></div>
    <div class="wrap">
      <SectionHead eyebrow="Our Materials" title="Everything Your Site Needs —" accent="Supplied From One Yard" sub="Premium recycled sand and aggregate materials, sustainable · reliable · on-time." />
      <div class="grid g3">
        <ProductCard v-for="(p, i) in products" :key="p.slug" :p="p" :delay="i % 3" />
      </div>
      <div style="text-align:center;margin-top:44px" v-reveal>
        <RouterLink to="/products" class="btn btn-ghost">View All Products <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
    </div>
  </section>

  <!-- PROCESS -->
  <section>
    <div class="wrap split">
      <div>
        <div class="eyebrow" v-reveal>How It Works</div>
        <h2 class="h2" v-reveal="1">From Construction Waste to <span class="grad">Delivered Material</span></h2>
        <p class="muted" v-reveal="2">A simple, transparent flow so you always know what’s happening with your order.</p>
        <ul class="list" v-reveal="2"><li v-for="f in flow" :key="f"><i class="bi bi-check-circle-fill"></i> {{ f }}</li></ul>
        <RouterLink to="/quote" class="btn btn-gold" v-reveal="3">Start Your Order <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="grid" style="gap:18px">
        <div v-for="(s, i) in steps" :key="s.n" class="card step" v-reveal="i"><div class="num">{{ s.n }}</div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
      </div>
    </div>
  </section>

  <!-- ABOUT TEASER -->
  <section>
    <div class="wrap split">
      <div class="media" v-reveal><img src="/media/facility.jpg" alt="Old City Sand Washing Facility" loading="lazy" /></div>
      <div>
        <div class="eyebrow" v-reveal>About Us</div>
        <h2 class="h2" v-reveal="1">A Dubai Recycling Company <span class="grad">Built on Reliability</span></h2>
        <p class="muted" style="margin-bottom:16px" v-reveal="2"><b style="color:#fff">OLD CITY SAND WASHING LLC</b> is a leading recycling and construction materials company based in Dubai, Ras Al Khor Industrial Area 1. Founded in {{ site.founded }}, we convert construction waste into black, white and red sands, road base and aggregates, delivered across the UAE.</p>
        <p class="muted" style="margin-bottom:22px" v-reveal="2"><b style="color:var(--gold)">Our mission:</b> to lead the region in sustainable construction material recycling by delivering premium, eco-friendly sand products to support Dubai’s greener future.</p>
        <div class="grid g2" style="gap:14px;margin-bottom:28px" v-reveal="3">
          <div class="pill"><i class="bi bi-building-check"></i><div><b>Est. {{ site.founded }}</b><small>Ras Al Khor Ind. Area 1</small></div></div>
          <div class="pill"><i class="bi bi-patch-check"></i><div><b>License {{ site.license }}</b><small>Reg No: {{ site.reg }}</small></div></div>
        </div>
        <RouterLink to="/about" class="btn btn-ghost" v-reveal="3">Read Our Story <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
    </div>
  </section>

  <!-- METRICS -->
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

  <!-- QUOTE -->
  <section>
    <div class="wrap">
      <SectionHead eyebrow="Instant Quote Tool" title="Build Your Order." accent="Get Pricing in Minutes." sub="Pick your material and quantity — we’ll send it straight to our team on WhatsApp for a fast quote." />
      <QuoteTool />
    </div>
  </section>

  <!-- FAQ -->
  <section>
    <div class="wrap">
      <SectionHead eyebrow="FAQ" title="Frequently Asked" accent="Questions" sub="Quick answers about our materials, ordering and delivery." />
      <FaqList :items="faqs.slice(0, 5)" />
      <div style="text-align:center;margin-top:36px" v-reveal><RouterLink to="/faq" class="btn btn-ghost">See All FAQs <i class="bi bi-arrow-right"></i></RouterLink></div>
    </div>
  </section>

  <CtaBand />
</template>
