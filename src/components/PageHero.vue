<script setup>
// Reusable inner-page banner: responsive WebP cover, brand gradient overlay, Ken Burns +
// parallax background, fade-up text, breadcrumb and a wave divider into the content.
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useHeroHeader } from '../composables/heroHeader'

const props = defineProps({
  eyebrow: String,
  title: String,
  accent: String,
  lead: String,
  /** a hero set name from /img/hero (e.g. "plant-3") or any image path */
  img: { type: String, default: 'plant-1' },
  /** CSS object-position for the focal point */
  pos: { type: String, default: 'center' },
  crumbs: { type: Array, default: () => [] }
})

const WIDTHS = [640, 1024, 1440, 1920]
const isSet = computed(() => !props.img.includes('/'))
const src = computed(() => (isSet.value ? `/img/hero/${props.img}-1920.webp` : props.img))
const srcset = computed(() => (isSet.value ? WIDTHS.map((w) => `/img/hero/${props.img}-${w}.webp ${w}w`).join(', ') : undefined))

useHeroHeader()

// subtle parallax: the background drifts at 30 % of the scroll speed (transform only)
const bg = ref(null)
let raf = 0
function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const y = window.scrollY
    if (bg.value && y < window.innerHeight * 1.2) bg.value.style.transform = `translate3d(0, ${y * 0.3}px, 0)`
  })
}
const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
onMounted(() => { if (!reduced) window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) })
</script>

<template>
  <section class="page-head">
    <div ref="bg" class="ph-bg">
      <img :src="src" :srcset="srcset" sizes="100vw" alt="" width="1920" height="1080" fetchpriority="high" decoding="async" :style="{ objectPosition: pos }" />
    </div>
    <div class="shade"></div>
    <span class="ph-orb o1" aria-hidden="true"></span>
    <span class="ph-orb o2" aria-hidden="true"></span>
    <div class="container">
      <nav v-if="crumbs.length" class="crumbs enter" :aria-label="$t('common.breadcrumb')">
        <RouterLink to="/">{{ $t('nav.home') }}</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <i class="bi bi-chevron-right"></i>
          <RouterLink v-if="c.to" :to="c.to">{{ c.label }}</RouterLink>
          <span v-else aria-current="page">{{ c.label }}</span>
        </template>
      </nav>
      <div v-if="eyebrow" class="eyebrow enter" style="--d:1">{{ eyebrow }}</div>
      <h1 class="enter" style="--d:2">{{ title }} <span v-if="accent">{{ accent }}</span></h1>
      <p v-if="lead" class="lead enter" style="--d:3">{{ lead }}</p>
      <div v-if="$slots.default" class="enter" style="--d:4"><slot /></div>
    </div>
    <svg class="ph-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 58C180 84 360 92 540 74S900 22 1080 26s300 34 360 44v20H0Z" opacity=".45" />
      <path d="M0 70c200 18 420 24 620 6S980 38 1160 50c110 7 220 8 280 4v36H0Z" />
    </svg>
  </section>
</template>
