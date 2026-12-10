<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { site, materials, services, waLink } from '../data/site'
import { toggleTheme } from '../theme'
import BrandLogo from './BrandLogo.vue'

const route = useRoute()
const scrolled = ref(false)
const drawer = ref(false)

const sands = materials.filter((m) => m.cat === 'sand')
const aggs = materials.filter((m) => m.cat === 'aggregate')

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
watch(() => route.fullPath, () => setDrawer(false))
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
        <span><i class="bi bi-clock"></i> {{ site.hours }}</span>
        <RouterLink to="/contact"><i class="bi bi-geo-alt"></i> Ras Al Khor, Dubai · Al Sajaa, Sharjah</RouterLink>
      </div>
      <div class="tb-r">
        <a :href="'mailto:' + site.email" class="hide-lg"><i class="bi bi-envelope"></i> {{ site.email }}</a>
        <a :href="'tel:' + site.phones[0].href"><i class="bi bi-telephone"></i> {{ site.phones[0].label }}</a>
        <a :href="waLink()" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> {{ site.whatsappLabel }}</a>
      </div>
    </div>
  </div>

  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="container header-inner">
      <RouterLink to="/" aria-label="Old City Sand Washing — Home"><BrandLogo /></RouterLink>

      <nav class="nav" aria-label="Main navigation">
        <div class="nav-item"><RouterLink to="/" class="nav-link" :class="{ active: active === 'home' }">Home</RouterLink></div>
        <div class="nav-item">
          <RouterLink to="/products" class="nav-link" :class="{ active: active === 'products' }">Materials <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel mega">
              <div>
                <h6>Sand</h6>
                <RouterLink v-for="m in sands" :key="m.slug" :to="'/products/' + m.slug" class="dd-link">
                  <img :src="m.img" alt="" loading="lazy" /><span><b>{{ m.name }}</b><small>{{ m.aka }}</small></span>
                </RouterLink>
              </div>
              <div>
                <h6>Road base &amp; aggregate</h6>
                <RouterLink v-for="m in aggs" :key="m.slug" :to="'/products/' + m.slug" class="dd-link">
                  <img :src="m.img" alt="" loading="lazy" /><span><b>{{ m.name }}</b><small>{{ m.aka }}</small></span>
                </RouterLink>
              </div>
              <RouterLink to="/quote" class="mega-promo">
                <img src="/img/plant-5.jpg" alt="" loading="lazy" />
                <div><small>Truck calculator</small><b>Send it. Get a price.</b><span class="btn btn-primary btn-sm">Calculate <i class="bi bi-arrow-right"></i></span></div>
              </RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item">
          <RouterLink to="/services" class="nav-link" :class="{ active: active === 'services' }">Services <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel">
              <RouterLink v-for="s in services" :key="s.slug" :to="'/services/' + s.slug" class="dd-link">
                <span class="dd-ic"><i class="bi" :class="s.icon"></i></span><span><b>{{ s.name }}</b><small>{{ s.tag }}</small></span>
              </RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item"><RouterLink to="/fleet" class="nav-link" :class="{ active: active === 'fleet' }">Fleet</RouterLink></div>
        <div class="nav-item">
          <RouterLink to="/about" class="nav-link" :class="{ active: active === 'about' }">Company <i class="bi bi-chevron-down"></i></RouterLink>
          <div class="dropdown">
            <div class="dd-panel">
              <RouterLink to="/about" class="dd-link"><span class="dd-ic"><i class="bi bi-building"></i></span><span><b>About us</b><small>Our plant, fleet &amp; group</small></span></RouterLink>
              <RouterLink to="/license" class="dd-link"><span class="dd-ic"><i class="bi bi-patch-check"></i></span><span><b>Trade license</b><small>No. {{ site.license }}</small></span></RouterLink>
              <RouterLink to="/faq" class="dd-link"><span class="dd-ic"><i class="bi bi-question-circle"></i></span><span><b>FAQ</b><small>Orders, delivery &amp; materials</small></span></RouterLink>
            </div>
          </div>
        </div>
        <div class="nav-item"><RouterLink to="/contact" class="nav-link" :class="{ active: active === 'contact' }">Contact</RouterLink></div>
      </nav>

      <div class="header-actions">
        <button class="icon-btn theme-btn" type="button" aria-label="Switch dark / light mode" title="Dark / light mode" @click="toggleTheme">
          <i class="bi bi-moon-stars-fill"></i><i class="bi bi-sun-fill"></i>
        </button>
        <RouterLink to="/quote" class="btn btn-primary btn-sm">Get a Price</RouterLink>
        <button class="icon-btn burger" type="button" aria-label="Open menu" @click="setDrawer(true)"><i class="bi bi-list"></i></button>
      </div>
    </div>
  </header>

  <div class="drawer-ov" :class="{ show: drawer }" @click="setDrawer(false)"></div>
  <aside class="drawer" :class="{ open: drawer }" :aria-hidden="!drawer" aria-label="Menu">
    <div class="dr-head">
      <BrandLogo />
      <button class="icon-btn" type="button" aria-label="Close menu" @click="setDrawer(false)"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="dr-body">
      <RouterLink to="/" :class="{ active: active === 'home' }"><i class="bi bi-house"></i> Home</RouterLink>
      <details class="dr-group">
        <summary><i class="bi bi-layers"></i> Materials <i class="bi bi-chevron-down"></i></summary>
        <div class="dr-sub">
          <RouterLink to="/products">All materials</RouterLink>
          <RouterLink v-for="m in materials" :key="m.slug" :to="'/products/' + m.slug">{{ m.name }}</RouterLink>
        </div>
      </details>
      <details class="dr-group">
        <summary><i class="bi bi-cone-striped"></i> Services <i class="bi bi-chevron-down"></i></summary>
        <div class="dr-sub">
          <RouterLink to="/services">All services</RouterLink>
          <RouterLink v-for="s in services" :key="s.slug" :to="'/services/' + s.slug">{{ s.name }}</RouterLink>
        </div>
      </details>
      <RouterLink to="/fleet" :class="{ active: active === 'fleet' }"><i class="bi bi-truck"></i> Fleet &amp; equipment</RouterLink>
      <RouterLink to="/about"><i class="bi bi-building"></i> About us</RouterLink>
      <RouterLink to="/license"><i class="bi bi-patch-check"></i> Trade license</RouterLink>
      <RouterLink to="/faq"><i class="bi bi-question-circle"></i> FAQ</RouterLink>
      <RouterLink to="/contact" :class="{ active: active === 'contact' }"><i class="bi bi-chat-dots"></i> Contact</RouterLink>
    </div>
    <div class="dr-foot">
      <RouterLink to="/quote" class="btn btn-primary">Get a Price</RouterLink>
      <a :href="'tel:' + site.phones[0].href" class="btn btn-outline"><i class="bi bi-telephone"></i> {{ site.phones[0].label }}</a>
    </div>
  </aside>
</template>
