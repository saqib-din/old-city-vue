<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import { theme, setTheme, toggleTheme } from '../theme'
import { LOCALES, setLocale } from '../i18n'
import BrandLogo from './BrandLogo.vue'
import LangSwitch from './LangSwitch.vue'

const { locale } = useI18n()
const c = useContent()
const wa = useWa()
const route = useRoute()
const scrolled = ref(false)
const drawer = ref(false)

const sands = computed(() => c.value.materials.filter((m) => m.cat === 'sand'))
const aggs = computed(() => c.value.materials.filter((m) => m.cat === 'aggregate'))

const active = computed(() => {
  const p = route.path
  if (p === '/') return 'home'
  if (p.startsWith('/products')) return 'products'
  if (p.startsWith('/services')) return 'services'
  if (p === '/fleet') return 'fleet'
  if (['/about', '/license', '/faq'].includes(p)) return 'about'
  if (p === '/contact') return 'contact'
  return ''
})

function setDrawer(v) {
  drawer.value = v
  document.body.style.overflow = v ? 'hidden' : ''
}
const onScroll = () => (scrolled.value = window.scrollY > 10)
const onKey = (e) => e.key === 'Escape' && setDrawer(false)
// Desktop dropdowns open on hover/focus. After a link is chosen they stay shut, even while the
// pointer still rests where the menu was, until the pointer enters a top-level link again
// (or the keyboard is used), so they never hang open over the new page.
const ddOff = ref(false)
function closeDropdowns() {
  ddOff.value = true
  const el = document.activeElement
  if (el && el.closest && el.closest('.nav')) el.blur()
}
watch(() => route.fullPath, () => { setDrawer(false); closeDropdowns() })
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="topbar">
    <div class="container">
      <div class="tb-l">
        <span><i class="bi bi-clock"></i> {{ c.site.hours }}</span>
        <RouterLink to="/contact"><i class="bi bi-geo-alt"></i> {{ $t('nav.yards') }}</RouterLink>
      </div>
      <div class="tb-r">
        <a :href="'mailto:' + c.site.email" class="hide-lg"><i class="bi bi-envelope"></i> <span class="ltr">{{ c.site.email }}</span></a>
        <a :href="'tel:' + c.site.phones[0].href"><i class="bi bi-telephone"></i> <span class="ltr">{{ c.site.phones[0].label }}</span></a>
        <a :href="wa()" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> <span class="ltr">{{ c.site.whatsappLabel }}</span></a>
      </div>
    </div>
  </div>

  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="container header-inner">
      <RouterLink to="/" :aria-label="$t('brand.homeAria')"><BrandLogo /></RouterLink>

      <nav class="nav" :class="{ 'dd-off': ddOff }" :aria-label="$t('nav.mainNav')" @click="(e) => e.target.closest('a') && closeDropdowns()" @keydown="ddOff = false">
        <div class="nav-item"><RouterLink to="/" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'home' }">{{ $t('nav.home') }}</RouterLink></div>
        <div class="nav-item">
          <RouterLink to="/products" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'products' }">{{ $t('nav.materials') }} <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel mega">
              <div>
                <h6>{{ $t('nav.sandGroup') }}</h6>
                <RouterLink v-for="m in sands" :key="m.slug" :to="'/products/' + m.slug" class="dd-link">
                  <img :src="m.img" alt="" loading="lazy" /><span><b>{{ m.name }}</b><small>{{ m.aka }}</small></span>
                </RouterLink>
              </div>
              <div>
                <h6>{{ $t('nav.aggGroup') }}</h6>
                <RouterLink v-for="m in aggs" :key="m.slug" :to="'/products/' + m.slug" class="dd-link">
                  <img :src="m.img" alt="" loading="lazy" /><span><b>{{ m.name }}</b><small>{{ m.aka }}</small></span>
                </RouterLink>
              </div>
              <RouterLink to="/quote" class="mega-promo">
                <img src="/img/hero/plant-5-640.webp" alt="" width="640" height="360" loading="lazy" decoding="async" />
                <div><small>{{ $t('nav.promoKicker') }}</small><b>{{ $t('nav.promoTitle') }}</b><span class="btn btn-primary btn-sm">{{ $t('nav.promoBtn') }} <i class="bi bi-arrow-right"></i></span></div>
              </RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item">
          <RouterLink to="/services" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'services' }">{{ $t('nav.services') }} <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel">
              <RouterLink v-for="s in c.services" :key="s.slug" :to="'/services/' + s.slug" class="dd-link">
                <span class="dd-ic"><i class="bi" :class="s.icon"></i></span><span><b>{{ s.name }}</b><small>{{ s.tag }}</small></span>
              </RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item"><RouterLink to="/fleet" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'fleet' }">{{ $t('nav.fleet') }}</RouterLink></div>
        <div class="nav-item">
          <RouterLink to="/about" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'about' }">{{ $t('nav.company') }} <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel">
              <RouterLink to="/about" class="dd-link"><span class="dd-ic"><i class="bi bi-building"></i></span><span><b>{{ $t('nav.aboutUs') }}</b><small>{{ $t('nav.aboutSub') }}</small></span></RouterLink>
              <RouterLink to="/license" class="dd-link"><span class="dd-ic"><i class="bi bi-patch-check"></i></span><span><b>{{ $t('nav.license') }}</b><small>{{ $t('nav.licenseSub', { no: c.site.license }) }}</small></span></RouterLink>
              <RouterLink to="/faq" class="dd-link"><span class="dd-ic"><i class="bi bi-question-circle"></i></span><span><b>{{ $t('nav.faq') }}</b><small>{{ $t('nav.faqSub') }}</small></span></RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item"><RouterLink to="/contact" class="nav-link" @mouseenter="ddOff = false" :class="{ active: active === 'contact' }">{{ $t('nav.contact') }}</RouterLink></div>
      </nav>

      <div class="header-actions">
        <LangSwitch />
        <button class="icon-btn theme-btn" type="button" :aria-label="$t('nav.theme')" :title="theme === 'dark' ? $t('nav.toLight') : $t('nav.toDark')" @click="toggleTheme">
          <i class="bi bi-moon-stars-fill"></i><i class="bi bi-sun-fill"></i>
        </button>
        <RouterLink to="/quote" class="btn btn-primary btn-sm">{{ $t('common.getPrice') }}</RouterLink>
        <button class="icon-btn burger" type="button" :aria-label="$t('nav.openMenu')" :aria-expanded="drawer" aria-controls="site-drawer" @click="setDrawer(true)"><i class="bi bi-list"></i></button>
      </div>
    </div>
  </header>

  <div class="drawer-ov" :class="{ show: drawer }" @click="setDrawer(false)"></div>
  <aside id="site-drawer" class="drawer" :class="{ open: drawer }" :aria-hidden="!drawer" :aria-label="$t('nav.menu')">
    <div class="dr-head">
      <BrandLogo />
      <button class="icon-btn" type="button" :aria-label="$t('nav.closeMenu')" @click="setDrawer(false)"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="dr-body">
      <div class="dr-prefs">
        <div>
          <span>{{ $t('nav.language') }}</span>
          <div class="seg" role="group" :aria-label="$t('nav.chooseLanguage')">
            <button v-for="l in LOCALES" :key="l.code" type="button" :lang="l.code" :aria-pressed="locale === l.code" @click="setLocale(l.code)">{{ l.label }}</button>
          </div>
        </div>
        <div>
          <span>{{ $t('nav.appearance') }}</span>
          <div class="seg" role="group" :aria-label="$t('nav.theme')">
            <button type="button" :aria-pressed="theme === 'light'" @click="setTheme('light')"><i class="bi bi-sun-fill"></i> {{ $t('nav.toLight') }}</button>
            <button type="button" :aria-pressed="theme === 'dark'" @click="setTheme('dark')"><i class="bi bi-moon-stars-fill"></i> {{ $t('nav.toDark') }}</button>
          </div>
        </div>
      </div>
      <RouterLink to="/" :class="{ active: active === 'home' }"><i class="bi bi-house"></i> {{ $t('nav.home') }}</RouterLink>
      <details class="dr-group">
        <summary><i class="bi bi-layers"></i> {{ $t('nav.materials') }} <i class="bi bi-chevron-down"></i></summary>
        <div class="dr-sub">
          <RouterLink to="/products">{{ $t('nav.allMaterials') }}</RouterLink>
          <RouterLink v-for="m in c.materials" :key="m.slug" :to="'/products/' + m.slug">{{ m.name }}</RouterLink>
        </div>
      </details>
      <details class="dr-group">
        <summary><i class="bi bi-cone-striped"></i> {{ $t('nav.services') }} <i class="bi bi-chevron-down"></i></summary>
        <div class="dr-sub">
          <RouterLink to="/services">{{ $t('nav.allServices') }}</RouterLink>
          <RouterLink v-for="s in c.services" :key="s.slug" :to="'/services/' + s.slug">{{ s.name }}</RouterLink>
        </div>
      </details>
      <RouterLink to="/fleet" :class="{ active: active === 'fleet' }"><i class="bi bi-truck"></i> {{ $t('nav.fleetEquipment') }}</RouterLink>
      <RouterLink to="/about"><i class="bi bi-building"></i> {{ $t('nav.aboutUs') }}</RouterLink>
      <RouterLink to="/license"><i class="bi bi-patch-check"></i> {{ $t('nav.license') }}</RouterLink>
      <RouterLink to="/faq"><i class="bi bi-question-circle"></i> {{ $t('nav.faq') }}</RouterLink>
      <RouterLink to="/contact" :class="{ active: active === 'contact' }"><i class="bi bi-chat-dots"></i> {{ $t('nav.contact') }}</RouterLink>
    </div>
    <div class="dr-foot">
      <RouterLink to="/quote" class="btn btn-primary">{{ $t('common.getPrice') }}</RouterLink>
      <a :href="'tel:' + c.site.phones[0].href" class="btn btn-outline"><i class="bi bi-telephone"></i> <span class="ltr">{{ c.site.phones[0].label }}</span></a>
    </div>
  </aside>
</template>
