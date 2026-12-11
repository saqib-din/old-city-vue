<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import SectionHead from '../components/SectionHead.vue'
import ProductCard from '../components/ProductCard.vue'
import ServiceCard from '../components/ServiceCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import QuoteTool from '../components/QuoteTool.vue'
import { useHeroHeader } from '../composables/heroHeader'
import { reviews as realReviews } from '../data/reviews'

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
// The source footage is fast, so it plays at a calmer rate.
const RATE = 0.6
const slow = (v) => { v.defaultPlaybackRate = RATE; v.playbackRate = RATE }
function attach() {
  const v = video.value
  if (!v || v.src) return
  slow(v)
  v.addEventListener('loadedmetadata', () => slow(v), { once: true })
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

// teams
const TEAM_META = [
  { icon: 'bi-droplet-half', img: '/img/team/plant.webp' },
  { icon: 'bi-truck', img: '/img/team/fleet.webp' },
  { icon: 'bi-cone-striped', img: '/img/team/earthworks.webp' },
  { icon: 'bi-headset', img: '/img/team/sales.webp' }
]
const team = computed(() => tm('home.team.items').map((o, i) => ({
  t: rt(o.t), tag: rt(o.tag), d: rt(o.d), tags: o.tags.map((x) => rt(x)), ...TEAM_META[i % TEAM_META.length]
})))

// reviews: real ones from data/reviews.js; until there are any, clearly labelled sample cards are shown
// (no aggregate rating is shown for samples)
const sampleReviews = computed(() => tm('home.reviews.samples').map((o) => ({
  name: rt(o.name), role: rt(o.role), project: rt(o.project), rating: 5, text: o.text.map((x) => rt(x)), sample: true
})))
const rv = computed(() => {
  if (realReviews.length) {
    return realReviews.map((r) => ({ ...r, rating: r.rating || 5, text: (r.text[locale.value] || r.text.en || []) }))
  }
  return sampleReviews.value
})
const rvSample = computed(() => !realReviews.length)
const rvAvg = computed(() => rv.value.length ? (rv.value.reduce((a, r) => a + r.rating, 0) / rv.value.length).toFixed(1) : '0')
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const track = ref(null)
const rvPage = ref(0)
const rvPages = ref(1)
function rvMeasure() {
  const el = track.value
  if (!el) return
  const pages = Math.max(1, Math.round(el.scrollWidth / el.clientWidth))
  rvPages.value = pages
  const max = el.scrollWidth - el.clientWidth
  rvPage.value = max <= 0 ? 0 : Math.round((Math.abs(el.scrollLeft) / max) * (pages - 1))
}
function rvGo(i) {
  const el = track.value
  if (!el) return
  const dir = getComputedStyle(el).direction === 'rtl' ? -1 : 1
  const max = el.scrollWidth - el.clientWidth
  const n = Math.min(Math.max(i, 0), rvPages.value - 1)
  el.scrollTo({ left: dir * (rvPages.value > 1 ? (max * n) / (rvPages.value - 1) : 0) })
}
function rvTextScroll(e) {
  const el = e.target
  el.classList.toggle('end', el.scrollTop + el.clientHeight >= el.scrollHeight - 4)
}
onMounted(() => {
  rvMeasure()
  window.addEventListener('resize', rvMeasure, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', rvMeasure))

// team: one panel open at a time
const teamOpen = ref(0)
// auto-play: the open panel's progress line fills, then the next panel opens.
// Paused while the pointer/focus is on the row or the row is off-screen; off on phones and reduced motion.
const teamRow = ref(null)
const teamHold = ref(false)
const teamSeen = ref(false)
const teamAuto = ref(false)
const nextTeam = () => { teamOpen.value = (teamOpen.value + 1) % team.value.length }
onMounted(() => {
  const mq = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)')
  const sync = () => { teamAuto.value = mq.matches }
  sync(); mq.addEventListener('change', sync)
  if (teamRow.value && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { teamSeen.value = e.isIntersecting }, { threshold: 0.35 }).observe(teamRow.value)
  }
})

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

  <!-- QUICK PRICE -->
  <section class="quick-price">
    <div class="container">
      <div class="qp-card" v-reveal>
        <div class="qp-intro">
          <span class="qp-ic"><i class="bi bi-tag-fill"></i></span>
          <div>
            <h2>{{ $t('home.hero.panelTitle') }}</h2>
            <p>{{ $t('home.hero.panelText') }}</p>
          </div>
        </div>
        <div class="qp-loads">
          <span v-for="t in c.trucks" :key="t.key"><b>{{ t.m3 }}</b><small>{{ $t('home.hero.loadUnit') }}</small></span>
        </div>
        <div class="qp-rows">
          <a :href="'tel:' + c.site.phones[0].href"><i class="bi bi-telephone-fill"></i><span><small>{{ $t('home.hero.call') }}</small><b class="ltr">{{ c.site.phones[0].label }}</b></span></a>
          <a :href="wa()" target="_blank" rel="noopener"><i class="bi bi-whatsapp wa"></i><span><small>{{ $t('home.hero.wa') }}</small><b class="ltr">{{ c.site.whatsappLabel }}</b></span></a>
          <a :href="'mailto:' + c.site.email"><i class="bi bi-envelope-fill"></i><span><small>{{ $t('home.hero.mail') }}</small><b class="ltr">{{ c.site.email }}</b></span></a>
        </div>
        <RouterLink to="/quote" class="btn btn-primary qp-btn">{{ $t('home.hero.panelBtn') }} <i class="bi bi-arrow-right"></i></RouterLink>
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

  <!-- TEAMS -->
  <section class="section alt tx-sec">
    <div class="container">
      <div class="sec-row">
        <SectionHead :eyebrow="$t('home.team.eyebrow')" :title="$t('home.team.title')" :accent="$t('home.team.accent')" :sub="$t('home.team.sub')" />
        <RouterLink to="/contact" class="btn btn-outline" v-reveal>{{ $t('home.team.footBtn') }} <i class="bi bi-arrow-right"></i></RouterLink>
      </div>
      <div ref="teamRow" class="tx-row" :class="{ hold: teamHold || !teamSeen }" v-reveal @mouseenter="teamHold = true" @mouseleave="teamHold = false" @focusin="teamHold = true" @focusout="teamHold = false">
        <article
          v-for="(m, i) in team" :key="i" class="tx-panel" :class="{ on: teamOpen === i }" tabindex="0"
          :aria-expanded="teamOpen === i" @mouseenter="teamOpen = i" @focus="teamOpen = i" @click="teamOpen = i"
        >
          <img :src="m.img" :alt="m.t" width="720" height="900" loading="lazy" decoding="async" />
          <span v-if="teamAuto && teamOpen === i" :key="'p' + teamOpen" class="tx-prog" aria-hidden="true" @animationend="nextTeam"></span>
          <span class="tx-num">0{{ i + 1 }}</span>
          <span class="tx-big" aria-hidden="true">0{{ i + 1 }}</span>
          <span class="tx-side" aria-hidden="true"><i class="bi" :class="m.icon"></i><b>{{ m.t }}</b></span>
          <div class="tx-body">
            <span class="tx-ic"><i class="bi" :class="m.icon"></i></span>
            <small>{{ m.tag }}</small>
            <h3>{{ m.t }}</h3>
            <p>{{ m.d }}</p>
            <div class="tx-tags"><span v-for="g in m.tags" :key="g">{{ g }}</span></div>
          </div>
        </article>
      </div>
      <p class="tm-note" v-reveal><i class="bi bi-people-fill"></i> {{ $t('home.team.footText') }}</p>
    </div>
  </section>

  <!-- REVIEWS -->
  <section class="section rx-sec">
    <div class="container rx-layout">
      <aside class="rx-side">
        <SectionHead :eyebrow="$t('home.reviews.eyebrow')" :title="$t('home.reviews.title')" :accent="$t('home.reviews.accent')" :sub="$t('home.reviews.sub')" />
        <p v-if="rv.length && rvSample" class="rx-note"><i class="bi bi-info-circle"></i> {{ $t('home.reviews.sampleNote') }}</p>
        <div v-if="rv.length && !rvSample" class="rx-score" v-reveal>
          <div class="rx-score-top">
            <b>{{ rvAvg }}</b>
            <div>
              <span class="stars"><i v-for="n in 5" :key="n" class="bi bi-star-fill" :class="{ off: n > Math.round(+rvAvg) }"></i></span>
              <small>{{ $t('home.reviews.avg') }}</small>
            </div>
          </div>
          <div class="rx-score-foot">
            <span class="rx-avs"><span v-for="(r, i) in rv.slice(0, 4)" :key="i">{{ initials(r.name) }}</span></span>
            <small>{{ $t('home.reviews.count', { n: rv.length }) }}</small>
          </div>
        </div>
        <div class="rx-actions">
          <div v-if="rv.length && rvPages > 1" class="rx-nav">
            <button type="button" :aria-label="$t('home.reviews.prev')" :disabled="rvPage === 0" @click="rvGo(rvPage - 1)"><i class="bi bi-arrow-left"></i></button>
            <button type="button" :aria-label="$t('home.reviews.next')" :disabled="rvPage >= rvPages - 1" @click="rvGo(rvPage + 1)"><i class="bi bi-arrow-right"></i></button>
          </div>
          <a v-if="rv.length" :href="wa('wa.review')" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="bi bi-chat-quote"></i> {{ $t('home.reviews.inviteBtn') }}</a>
        </div>
      </aside>

      <div class="rx-main">
        <template v-if="rv.length">
          <div ref="track" class="rx-track" @scroll.passive="rvMeasure">
            <article v-for="(r, i) in rv" :key="i" class="rx-card">
              <i class="bi bi-quote rx-wm" aria-hidden="true"></i>
              <div class="rx-top">
                <span class="stars" :aria-label="r.rating + '/5'"><i v-for="n in 5" :key="n" class="bi bi-star-fill" :class="{ off: n > r.rating }"></i></span>
                <span v-if="r.project" class="rx-tag">{{ r.project }}</span>
              </div>
              <div class="rx-text" tabindex="0" @scroll.passive="rvTextScroll"><p v-for="(p, j) in r.text" :key="j">{{ p }}</p></div>
              <div class="rx-who">
                <span class="rx-av">{{ initials(r.name) }}</span>
                <div><b>{{ r.name }}</b><small>{{ r.role }}</small></div>
                <i v-if="!r.sample" class="bi bi-patch-check-fill rx-ok" aria-hidden="true"></i>
              </div>
            </article>
          </div>
          <div v-if="rvPages > 1" class="rx-progress">
            <button v-for="n in rvPages" :key="n" type="button" :class="{ on: rvPage === n - 1 }" :aria-label="$t('home.reviews.goTo', { n })" @click="rvGo(n - 1)"></button>
          </div>
        </template>
        <div v-else class="rq-invite rx-invite" v-reveal>
          <span class="rq-invite-ic"><i class="bi bi-chat-quote-fill"></i></span>
          <div><b>{{ $t('home.reviews.inviteTitle') }}</b><p>{{ $t('home.reviews.inviteText') }}</p></div>
          <a :href="wa('wa.review')" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="bi bi-whatsapp"></i> {{ $t('home.reviews.inviteBtn') }}</a>
        </div>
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
