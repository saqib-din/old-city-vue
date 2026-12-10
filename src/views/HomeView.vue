<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import ServiceCard from '../components/ServiceCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import QuoteTool from '../components/QuoteTool.vue'
import { useHeroHeader } from '../composables/heroHeader'

const { tm, rt, locale } = useI18n()
const c = useContent()
const wa = useWa()
useHeroHeader()
const list = (key) => tm(key).map((o) => ({ t: rt(o.t), d: rt(o.d) }))
const sep = computed(() => (locale.value === 'ar' ? '، ' : ', '))

// hero video
const video = ref(null)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const saveData = !!(navigator.connection && navigator.connection.saveData)
const playing = ref(false)
const ready = ref(false)
// The poster image is the LCP element; the heavy video only starts after the page has loaded.
function attach() {
  const v = video.value
  if (!v || v.src) return
  v.src = '/media/hero.webm'
  v.addEventListener('playing', () => { ready.value = true; playing.value = true }, { once: true })
  v.play().catch(() => {})
}
onMounted(() => {
  if (reduced || saveData) return
  const go = () => setTimeout(attach, 300)
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
})
function toggleVideo() {
  const v = video.value
  if (!v) return
  if (!v.src) { attach(); return }
  if (v.paused) { v.play(); playing.value = true } else { v.pause(); playing.value = false }
}

const tab = ref('sand')
const shown = computed(() => c.value.materials.filter((m) => m.cat === tab.value))
const points = computed(() => list('home.why.points'))
const steps = computed(() => list('home.steps.items'))

const bans = computed(() => c.value.truckBans.map((b) => {
  const [s, e] = b.split('–').map((x) => x.trim().split(':').map(Number))
  const a = s[0] + s[1] / 60, z = e[0] + e[1] / 60
  return { label: b, start: (a / 24) * 100, width: ((z - a) / 24) * 100 }
}))
</script>

<template>
  <!-- HERO with background video -->
  <section class="hero">
    <div class="hero-media">
      <img class="hero-poster" src="/img/hero/plant-1-1440.webp" srcset="/img/hero/plant-1-640.webp 640w, /img/hero/plant-1-1024.webp 1024w, /img/hero/plant-1-1440.webp 1440w, /img/hero/plant-1-1920.webp 1920w" sizes="100vw" width="1920" height="1080" alt="" fetchpriority="high" />
      <video ref="video" :class="{ on: ready }" muted loop playsinline preload="none" aria-hidden="true"></video>
    </div>
    <div class="shade"></div>
    <button class="video-toggle" type="button" :aria-label="playing ? $t('common.pauseVideo') : $t('common.playVideo')" :title="playing ? $t('common.pauseVideo') : $t('common.playVideo')" @click="toggleVideo">
      <i class="bi" :class="playing ? 'bi-pause-fill' : 'bi-play-fill'"></i>
    </button>

    <div class="container hero-center">
      <div class="eyebrow enter" style="--d:0">{{ $t('home.hero.eyebrow') }}</div>
      <h1 class="enter" style="--d:1">{{ $t('home.hero.title') }} <span>{{ $t('home.hero.accent') }}</span></h1>
      <i18n-t keypath="home.hero.lead" tag="p" class="lead enter" style="--d:2" scope="global">
        <template #loads><b>{{ $t('home.hero.loads') }}</b></template>
      </i18n-t>
      <div class="btn-row enter" style="--d:3">
        <RouterLink to="/quote" class="btn btn-primary">{{ $t('common.getAPrice') }} <i class="bi bi-arrow-right"></i></RouterLink>
        <RouterLink to="/products" class="btn btn-glass">{{ $t('home.hero.explore') }}</RouterLink>
      </div>
      <div class="hero-points enter" style="--d:4">
        <span><i class="bi bi-check-circle-fill"></i> {{ $t('home.hero.p1') }}</span>
        <span><i class="bi bi-check-circle-fill"></i> {{ $t('home.hero.p2') }}</span>
        <span><i class="bi bi-check-circle-fill"></i> {{ c.deliveryAreas.join(' · ') }}</span>
      </div>
      <div class="scroll-cue enter" style="--d:6" aria-hidden="true"></div>
    </div>

    <div class="hero-stats">
      <div class="container">
        <div class="hs"><b><span v-count="2700"></span><em> m³</em></b><small>{{ $t('home.stats.perDay') }}</small></div>
        <div class="hs"><b><span v-count="50"></span><em>+</em></b><small>{{ $t('home.stats.projects') }}</small></div>
        <div class="hs"><b><span v-count="30"></span><em>+</em></b><small>{{ $t('home.stats.marine') }}</small></div>
        <div class="hs"><b><span v-count="15"></span><em>+</em></b><small>{{ $t('home.stats.machines') }}</small></div>
      </div>
    </div>
  </section>

  <!-- MATERIALS -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead :eyebrow="$t('home.materials.eyebrow')" :title="$t('home.materials.title')" :accent="$t('home.materials.accent')" :sub="$t('home.materials.sub')" />
        <div class="tabs" role="tablist">
          <button role="tab" :aria-selected="tab === 'sand'" :class="{ on: tab === 'sand' }" @click="tab = 'sand'">{{ $t('home.materials.tabSand') }} <small>6</small></button>
          <button role="tab" :aria-selected="tab === 'aggregate'" :class="{ on: tab === 'aggregate' }" @click="tab = 'aggregate'">{{ $t('home.materials.tabAgg') }} <small>4</small></button>
        </div>
      </div>
      <Transition name="fade" mode="out-in">
        <div :key="tab" class="mat-grid">
          <ProductCard v-for="(p, i) in shown" :key="p.slug" :p="p" :delay="i % 3" />
        </div>
      </Transition>
    </div>
  </section>

  <!-- WHY -->
  <section class="section alt">
    <div class="container split">
      <div class="collage" v-reveal>
        <img src="/img/hero/plant-2-1024.webp" srcset="/img/hero/plant-2-640.webp 640w, /img/hero/plant-2-1024.webp 1024w" sizes="(max-width: 900px) 90vw, 560px" width="1024" height="576" :alt="$t('home.why.imgPlant')" loading="lazy" decoding="async" />
        <img src="/img/hero/plant-5-1024.webp" srcset="/img/hero/plant-5-640.webp 640w, /img/hero/plant-5-1024.webp 1024w" sizes="(max-width: 900px) 90vw, 560px" width="1024" height="576" :alt="$t('home.why.imgLoader')" loading="lazy" decoding="async" />
        <img src="/img/hero/plant-6-1024.webp" srcset="/img/hero/plant-6-640.webp 640w, /img/hero/plant-6-1024.webp 1024w" sizes="(max-width: 900px) 90vw, 560px" width="1024" height="576" :alt="$t('home.why.imgStock')" loading="lazy" decoding="async" />
        <div class="collage-badge"><b>2015</b><small>{{ $t('home.why.badge') }}</small></div>
      </div>
      <div>
        <SectionHead :eyebrow="$t('home.why.eyebrow')" :title="$t('home.why.title')" :accent="$t('home.why.accent')" :sub="$t('home.why.sub')" />
        <ol class="num-list">
          <li v-for="(p, i) in points" :key="i" v-reveal="i"><em>0{{ i + 1 }}</em><div><b>{{ p.t }}</b><span>{{ p.d }}</span></div></li>
        </ol>
        <div class="btn-row">
          <RouterLink to="/about" class="btn btn-primary">{{ $t('home.why.about') }}</RouterLink>
          <RouterLink to="/fleet" class="btn btn-outline">{{ $t('home.why.fleet') }}</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead :eyebrow="$t('home.services.eyebrow')" :title="$t('home.services.title')" :accent="$t('home.services.accent')" />
        <RouterLink to="/services" class="btn btn-outline" v-reveal>{{ $t('common.allServices') }} <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="svc-grid">
        <ServiceCard v-for="(s, i) in c.services" :key="s.slug" :s="s" :index="i" :delay="i" />
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section alt">
    <div class="container">
      <SectionHead center :eyebrow="$t('home.steps.eyebrow')" :title="$t('home.steps.title')" :accent="$t('home.steps.accent')" />
      <div class="process">
        <div v-for="(s, i) in steps" :key="i" class="pr-step" v-reveal="i"><div class="pr-dot">0{{ i + 1 }}</div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
      </div>
    </div>
  </section>

  <!-- CALCULATOR -->
  <section class="section" id="calculator">
    <div class="container">
      <SectionHead center :eyebrow="$t('home.calc.eyebrow')" :title="$t('home.calc.title')" :accent="$t('home.calc.accent')" :sub="$t('home.calc.sub')" />
      <QuoteTool />
    </div>
  </section>

  <!-- FLEET -->
  <section class="section alt">
    <div class="container">
      <div class="sec-row">
        <SectionHead :eyebrow="$t('home.fleet.eyebrow')" :title="$t('home.fleet.title')" :accent="$t('home.fleet.accent')" />
        <RouterLink to="/fleet" class="btn btn-outline" v-reveal>{{ $t('home.fleet.btn') }} <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="grid g3">
        <article v-for="(t, i) in c.trucks" :key="t.key" class="truck" v-reveal="i">
          <div class="truck-img">
            <div><img :src="t.img" :alt="t.name" loading="lazy" /></div>
            <span class="m3-badge"><b>{{ t.m3 }}</b><small>m³</small></span>
          </div>
          <div class="truck-body">
            <h3>{{ t.name }}</h3><small>{{ t.model }}</small>
            <div class="scale" role="img" :aria-label="$t('common.scaleLabel', { n: t.m3 })"><i v-for="n in 15" :key="n" :class="{ on: n <= t.m3 / 3 }"></i></div>
            <p><i class="bi" :class="t.icon"></i> {{ t.best }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- EQUIPMENT -->
  <section class="section">
    <div class="container">
      <div class="sec-row">
        <SectionHead :eyebrow="$t('home.equipment.eyebrow')" :title="$t('home.equipment.title')" :accent="$t('home.equipment.accent')" :sub="$t('home.equipment.sub')" />
        <RouterLink to="/services/equipment-rental" class="btn btn-outline" v-reveal>{{ $t('home.equipment.btn') }} <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div class="grid g3">
        <article v-for="(e, i) in c.equipment" :key="e.name" class="eq-card" v-reveal="i % 3">
          <div class="eq-img" :class="{ contain: e.contain }"><img :src="e.img" :alt="e.name" loading="lazy" /><span class="eq-type">{{ e.type }}</span></div>
          <div class="eq-body"><h3>{{ e.name }}</h3><div class="eq-specs"><span><small>{{ $t('common.weight') }}</small>{{ e.weight }}</span><span><small>{{ $t('common.spec') }}</small>{{ e.spec }}</span></div></div>
        </article>
      </div>
    </div>
  </section>

  <!-- FEATURED PROJECT -->
  <section class="section tight">
    <div class="container">
      <div class="banner" v-reveal>
        <img src="/img/eq-wa380.jpg" :alt="$t('home.banner.imgAlt')" loading="lazy" />
        <div class="banner-in">
          <div class="eyebrow">{{ $t('home.banner.eyebrow') }}</div>
          <h2>{{ $t('home.banner.title') }} <span>{{ $t('home.banner.accent') }}</span></h2>
          <p>{{ $t('home.banner.text') }}</p>
          <div class="banner-stats">
            <div><b>30+</b><small>{{ $t('home.banner.s1') }}</small></div>
            <div><b>FIFA</b><small>{{ $t('home.banner.s2') }}</small></div>
          </div>
          <RouterLink to="/services/beach-profiling" class="btn btn-primary">{{ $t('home.banner.btn') }} <i class="bi bi-arrow-right"></i></RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- DELIVERY -->
  <section class="section">
    <div class="container">
      <SectionHead :eyebrow="$t('home.yards.eyebrow')" :title="$t('home.yards.title')" :accent="$t('home.yards.accent')" />
      <div class="grid g2" style="margin-bottom:24px">
        <a v-for="(y, i) in c.yards" :key="y.icon" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
          <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">{{ $t('common.getDirections') }} <i class="bi bi-arrow-up-right"></i></span></div>
        </a>
      </div>
      <div class="card hours" v-reveal>
        <h3><i class="bi bi-sign-stop-fill"></i> {{ $t('home.yards.bans') }}</h3>
        <div class="day">
          <span v-for="b in bans" :key="b.label" class="ban" :style="{ insetInlineStart: b.start + '%', width: b.width + '%' }"></span>
          <span v-for="h in [0, 6, 12, 18, 24]" :key="h" class="hr" :class="{ first: h === 0, last: h === 24, mid: h === 6 || h === 18 }" :style="{ insetInlineStart: (h / 24) * 100 + '%' }">{{ String(h).padStart(2, '0') }}:00</span>
        </div>
        <div class="legend"><span><i></i> {{ $t('home.yards.window') }}</span><span><i class="r"></i> {{ $t('home.yards.restricted', { times: c.truckBans.join(sep) }) }}</span></div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section alt">
    <div class="container">
      <div class="faq-split">
        <div class="faq-side">
          <SectionHead :eyebrow="$t('home.faq.eyebrow')" :title="$t('home.faq.title')" :accent="$t('home.faq.accent')" :sub="$t('home.faq.sub')" />
          <div class="help-card" v-reveal>
            <h3>{{ $t('home.faq.helpTitle') }}</h3>
            <p>{{ $t('home.faq.helpText') }}</p>
            <div class="btn-row">
              <a :href="wa()" target="_blank" rel="noopener" class="btn btn-dark btn-sm"><i class="bi bi-whatsapp"></i> {{ $t('home.faq.helpWa') }}</a>
              <RouterLink to="/faq" class="btn btn-line-dark btn-sm">{{ $t('common.allQuestions') }}</RouterLink>
            </div>
          </div>
        </div>
        <FaqList :items="c.faqs.slice(0, 6)" />
      </div>
    </div>
  </section>

  <CtaBand pad />
</template>
