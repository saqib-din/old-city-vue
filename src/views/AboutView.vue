<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from '../data/content'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import CtaBand from '../components/CtaBand.vue'

const { tm, rt } = useI18n()
const c = useContent()
const links = ['/products', '/services/excavation', '/services/beach-profiling', '/products/recycled-road-base']
const icons = ['bi-layers', 'bi-cone-striped', 'bi-water', 'bi-recycle']
const what = computed(() => tm('about.what.items').map((o, i) => ({ t: rt(o.t), d: rt(o.d), to: links[i], icon: icons[i] })))
const timeline = computed(() => tm('about.journey.items').map((o) => ({ y: rt(o.y), t: rt(o.t), d: rt(o.d) })))
</script>

<template>
  <PageHero img="plant-1" :eyebrow="$t('about.hero.eyebrow')" :title="$t('about.hero.title')" :accent="$t('about.hero.accent')" :lead="$t('about.hero.lead')" :crumbs="[{ label: $t('license.crumbAbout') }]" />

  <section class="section" style="padding-bottom:0">
    <div class="container">
      <div class="stats-band" v-reveal>
        <div class="stat"><b class="ltr"><span v-count:plain="2015"></span></b><small>{{ $t('about.stats.est') }}</small></div>
        <div class="stat"><b class="ltr"><span v-count="50"></span><em>+</em></b><small>{{ $t('about.stats.projects') }}</small></div>
        <div class="stat"><b class="ltr"><span v-count="30"></span><em>+</em></b><small>{{ $t('about.stats.marine') }}</small></div>
        <div class="stat"><b class="ltr"><span v-count="15"></span><em>+</em></b><small>{{ $t('about.stats.machines') }}</small></div>
        <div class="stat"><b class="ltr"><span v-count="100"></span><em>+</em></b><small>{{ $t('about.stats.trucks') }}</small></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="media-frame" v-reveal>
        <img src="/img/hero/plant-4-1024.webp" srcset="/img/hero/plant-4-640.webp 640w, /img/hero/plant-4-1024.webp 1024w" sizes="(max-width: 900px) 90vw, 560px" width="1024" height="576" :alt="$t('about.who.imgPlant')" loading="lazy" decoding="async" />
        <img class="media-inset" src="/img/hero/plant-6-1024.webp" srcset="/img/hero/plant-6-640.webp 640w, /img/hero/plant-6-1024.webp 1024w" sizes="300px" width="1024" height="576" :alt="$t('about.who.imgLoader')" loading="lazy" decoding="async" />
        <div class="media-badge"><b class="ltr">2,700 m³</b><small>{{ $t('about.who.badge') }}</small></div>
      </div>
      <div>
        <SectionHead :eyebrow="$t('about.who.eyebrow')" :title="$t('about.who.title')" :accent="$t('about.who.accent')" />
        <i18n-t keypath="about.who.p1" tag="p" scope="global" style="margin-bottom:16px" v-reveal>
          <template #name><b style="color:var(--heading)">{{ c.site.name }}</b></template>
        </i18n-t>
        <p style="margin-bottom:26px" v-reveal>{{ $t('about.who.p2') }}</p>
        <div class="grid g2" style="gap:14px" v-reveal>
          <RouterLink to="/license" class="card" style="padding:18px"><b style="color:var(--heading)">{{ $t('about.who.license', { no: c.site.license }) }}</b><p>{{ $t('about.who.reg', { no: c.site.reg }) }}</p></RouterLink>
          <div class="card" style="padding:18px"><b style="color:var(--heading)">{{ $t('about.who.yards') }}</b><p>{{ $t('about.who.yardsSub') }}</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center :eyebrow="$t('about.what.eyebrow')" :title="$t('about.what.title')" :accent="$t('about.what.accent')" />
      <div class="grid g4">
        <RouterLink v-for="(w, i) in what" :key="w.to" :to="w.to" class="card" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="w.icon"></i></span><h3>{{ w.t }}</h3><p>{{ w.d }}</p>
          <span class="link-arrow" style="margin-top:14px">{{ $t('common.learnMore') }} <i class="bi bi-arrow-right"></i></span>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid g2">
      <div class="card" style="padding:36px" v-reveal>
        <div class="eyebrow">{{ $t('about.mission.eyebrow') }}</div>
        <h3 style="font-size:1.4rem;margin-bottom:10px">{{ $t('about.mission.title') }}</h3>
        <p>{{ $t('about.mission.text') }}</p>
      </div>
      <div class="card" style="padding:36px" v-reveal="1">
        <div class="eyebrow">{{ $t('about.vision.eyebrow') }}</div>
        <h3 style="font-size:1.4rem;margin-bottom:10px">{{ $t('about.vision.title') }}</h3>
        <p>{{ $t('about.vision.text') }}</p>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <SectionHead center :eyebrow="$t('about.journey.eyebrow')" :title="$t('about.journey.title')" :accent="$t('about.journey.accent')" />
      <div class="tl">
        <div v-for="(t, i) in timeline" :key="i" class="tl-i" v-reveal="i"><b>{{ t.y }}</b><h3>{{ t.t }}</h3><p>{{ t.d }}</p></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead center :eyebrow="$t('about.group.eyebrow')" :title="$t('about.group.title')" :accent="$t('about.group.accent')" />
      <div class="grid g5">
        <div v-for="(g, i) in c.group" :key="i" class="card grp-i" :class="{ self: g.self }" v-reveal="i % 4">
          <span class="icon-box"><i class="bi" :class="g.icon"></i></span>
          <b>{{ g.name }}</b><small>{{ g.note }}</small>
          <div v-if="g.self"><span class="self-tag">{{ $t('about.group.here') }}</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section tight">
    <div class="container grid g2">
      <a v-for="(y, i) in c.yards" :key="i" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
        <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
        <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">{{ $t('common.getDirections') }} <i class="bi bi-arrow-up-right"></i></span></div>
      </a>
    </div>
  </section>

  <CtaBand />
</template>
