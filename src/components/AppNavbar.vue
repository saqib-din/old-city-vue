<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { site, products, waLink } from '../data/site'

const route = useRoute()
const scrolled = ref(false)
const progress = ref(0)
const drawer = ref(false)
const menuWrap = ref(null)
const ind = ref({ w: 0, x: 0, o: 0 })

const activeKey = computed(() => {
  const p = route.path
  if (p === '/') return 'home'
  if (p.startsWith('/products')) return 'products'
  if (p === '/about' || p === '/license') return 'about'
  if (p === '/faq') return 'faq'
  if (p === '/contact') return 'contact'
  return ''
})

const dnav = [
  { key: 'home', to: '/', icon: 'bi-house-door-fill', label: 'Home' },
  { key: 'products', to: '/products', icon: 'bi-layers-fill', label: 'Products' },
  { key: 'about', to: '/about', icon: 'bi-building-check', label: 'About Us' },
  { key: 'license', to: '/license', icon: 'bi-patch-check-fill', label: 'Trade License' },
  { key: 'faq', to: '/faq', icon: 'bi-question-circle-fill', label: 'FAQ' },
  { key: 'contact', to: '/contact', icon: 'bi-chat-dots-fill', label: 'Contact' }
]

function move(el) {
  el = el || (menuWrap.value && menuWrap.value.querySelector(`[data-key="${activeKey.value}"]`))
  if (!el || !menuWrap.value || !menuWrap.value.offsetWidth) { ind.value = { ...ind.value, o: 0 }; return }
  const a = el.getBoundingClientRect()
  const b = menuWrap.value.getBoundingClientRect()
  ind.value = { w: a.width, x: a.left - b.left, o: 1 }
}
function onScroll() {
  const y = window.scrollY
  const h = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = y > 30
  progress.value = h > 0 ? (y / h) * 100 : 0
}
function setDrawer(v) {
  drawer.value = v
  document.body.style.overflow = v ? 'hidden' : ''
}
function onKey(e) { if (e.key === 'Escape') setDrawer(false) }
function onResize() { move(); if (window.innerWidth > 1080) setDrawer(false) }

watch(() => route.fullPath, async () => { setDrawer(false); await nextTick(); move() })
onMounted(() => {
  onScroll(); nextTick(move)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('load', () => move())
  document.addEventListener('keydown', onKey)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => move())
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="progress" :style="{ width: progress + '%' }"></div>

  <header class="site-header" :class="{ scrolled }">
    <div class="topstrip">
      <div class="wrap">
        <div class="ts-left">
          <RouterLink to="/contact"><i class="bi bi-geo-alt-fill"></i> Ras Al Khor Industrial Area 1, Dubai</RouterLink>
          <a :href="'mailto:' + site.email"><i class="bi bi-envelope-fill"></i> {{ site.email }}</a>
        </div>
        <div class="ts-right">
          <span class="ts-badge"><i class="bi bi-patch-check-fill"></i> License No. {{ site.license }}</span>
          <a :href="'tel:' + site.phones[1].href"><i class="bi bi-telephone-fill"></i> {{ site.phones[1].label }}</a>
          <a :href="waLink()" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>
        </div>
      </div>
    </div>

    <div class="nav-shell">
      <div class="wrap">
        <nav class="nav" aria-label="Main navigation">
          <RouterLink to="/" class="brand" aria-label="Old City Sand Washing - Home">
            <img src="/logo.png" alt="Old City Logo" @error="$event.target.style.display = 'none'" />
            <span class="bt"><strong>OLD CITY</strong><small>SAND WASHING LLC</small></span>
          </RouterLink>

          <div class="menu-wrap" ref="menuWrap" @mouseleave="move()">
            <ul class="menu">
              <li>
                <RouterLink to="/" data-key="home" :class="{ active: activeKey === 'home' }"
                  @mouseenter="move($event.currentTarget)">Home</RouterLink>
              </li>
              <li>
                <RouterLink to="/products" data-key="products" :class="{ active: activeKey === 'products' }"
                  @mouseenter="move($event.currentTarget)">Products <i class="bi bi-chevron-down"></i></RouterLink>
                <div class="dd">
                  <div class="dd-in">
                    <RouterLink v-for="p in products" :key="p.slug" class="dd-item" :to="'/products/' + p.slug">
                      <span class="dd-ic"><i class="bi" :class="p.icon"></i></span>
                      <span><b>{{ p.name }}</b><small>{{ p.bestFor }}</small></span>
                    </RouterLink>
                    <div class="dd-foot"><span>Need a custom order?</span>
                      <RouterLink to="/quote">Get a quote <i class="bi bi-arrow-right"></i></RouterLink>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <RouterLink to="/about" data-key="about" :class="{ active: activeKey === 'about' }"
                  @mouseenter="move($event.currentTarget)">About <i class="bi bi-chevron-down"></i></RouterLink>
                <div class="dd">
                  <div class="dd-in sm">
                    <RouterLink class="dd-item" to="/about"><span class="dd-ic"><i
                          class="bi bi-building-check"></i></span><span><b>About Us</b><small>Our story &amp;
                          mission</small></span></RouterLink>
                    <RouterLink class="dd-item" to="/license"><span class="dd-ic"><i
                          class="bi bi-patch-check-fill"></i></span><span><b>Trade License</b><small>No. {{ site.license
                          }} · view &amp; download</small></span></RouterLink>
                  </div>
                </div>
              </li>
              <li>
                <RouterLink to="/faq" data-key="faq" :class="{ active: activeKey === 'faq' }"
                  @mouseenter="move($event.currentTarget)">FAQ</RouterLink>
              </li>
              <li>
                <RouterLink to="/contact" data-key="contact" :class="{ active: activeKey === 'contact' }"
                  @mouseenter="move($event.currentTarget)">Contact</RouterLink>
              </li>
            </ul>
            <span class="menu-ind"
              :style="{ width: ind.w + 'px', transform: `translateX(${ind.x}px)`, opacity: ind.o }"></span>
          </div>

          <div class="nav-cta">
            <a :href="'tel:' + site.phones[0].href" class="btn btn-ghost btn-sm btn-phone"><i
                class="bi bi-telephone-fill"></i> {{ site.phones[0].label }}</a>
            <RouterLink to="/quote" class="btn btn-gold btn-sm">Get a Quote <i class="bi bi-arrow-right"></i>
            </RouterLink>
            <button class="burger" aria-label="Open menu" aria-controls="drawer"
              @click="setDrawer(true)"><span></span><span></span><span></span></button>
          </div>
        </nav>
      </div>
    </div>
  </header>

  <!-- mobile drawer -->
  <div class="drawer-ov" :class="{ show: drawer }" @click="setDrawer(false)"></div>
  <aside id="drawer" class="drawer" :class="{ open: drawer }" :aria-hidden="!drawer" aria-label="Mobile menu">
    <div class="dr-head">
      <RouterLink to="/" class="brand"><img src="/logo.png" alt="Old City Logo"
          @error="$event.target.style.display = 'none'" /><span class="bt"><strong>OLD CITY</strong><small>SAND WASHING
            LLC</small></span></RouterLink>
      <button class="dr-close" aria-label="Close menu" @click="setDrawer(false)"><i class="bi bi-x-lg"></i></button>
    </div>
    <nav class="dr-nav">
      <template v-for="n in dnav" :key="n.key">
        <RouterLink :to="n.to"
          :class="{ active: route.path === n.to || (n.to === '/products' && route.path.startsWith('/products')) }"><i
            class="bi" :class="n.icon"></i> {{ n.label }}</RouterLink>
        <div v-if="n.key === 'products'" class="dr-sub">
          <RouterLink v-for="p in products" :key="p.slug" :to="'/products/' + p.slug">{{ p.name }}</RouterLink>
        </div>
      </template>
    </nav>
    <div class="dr-foot">
      <RouterLink to="/quote" class="btn btn-gold">Get a Free Quote <i class="bi bi-arrow-right"></i></RouterLink>
      <a :href="waLink()" target="_blank" rel="noopener" class="btn btn-ghost"><i class="bi bi-whatsapp"></i> WhatsApp
        Us</a>
      <a :href="'tel:' + site.phones[0].href" class="btn btn-ghost"><i class="bi bi-telephone-fill"></i> {{
        site.phones[0].label }}</a>
      <small>License No. {{ site.license }} · Ras Al Khor, Dubai</small>
    </div>
  </aside>
</template>
