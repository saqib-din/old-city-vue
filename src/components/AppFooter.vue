<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import { api } from '../api'
import { toast } from '../composables/toast'
import BrandLogo from './BrandLogo.vue'

const { t } = useI18n()
const c = useContent()
const wa = useWa()
const year = new Date().getFullYear()

const quick = [
  ['/', 'nav.home'], ['/products', 'nav.materials'], ['/services', 'nav.services'], ['/fleet', 'nav.fleet'],
  ['/about', 'nav.aboutUs'], ['/license', 'nav.license'], ['/faq', 'nav.faq'], ['/quote', 'common.getPrice']
]

/* newsletter */
const email = ref('')
const hp = ref('') // honeypot: real people leave it empty
const err = ref('')
const busy = ref(false)
async function subscribe() {
  err.value = ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { err.value = t('footer.news.invalid'); return }
  busy.value = true
  try {
    await api('/newsletter', { method: 'POST', body: { email: email.value.trim(), website: hp.value } })
    toast(t('footer.news.done'), 'success')
    email.value = ''
  } catch {
    toast(t('footer.news.failed'), 'error')
  } finally {
    busy.value = false
  }
}

/* back to top (shown after scrolling) */
const showTop = ref(false)
const onScroll = () => (showTop.value = window.scrollY > 500)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <footer class="footer">
    <svg class="foot-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 0h1440v22c-160 26-330 40-520 30S560 8 380 10 90 34 0 44Z" />
    </svg>
    <div class="foot-glow" aria-hidden="true"></div>
    <div class="container">
      <div class="foot-contact">
        <a :href="'tel:' + c.site.phones[0].href" class="fc"><i class="bi bi-telephone-fill"></i><div><small>{{ $t('footer.callYard') }}</small><b class="ltr">{{ c.site.phones[0].label }}</b></div></a>
        <a :href="wa()" target="_blank" rel="noopener" class="fc"><i class="bi bi-whatsapp"></i><div><small>{{ $t('footer.waQuote') }}</small><b class="ltr">{{ c.site.whatsappLabel }}</b></div></a>
        <RouterLink to="/contact" class="fc"><i class="bi bi-geo-alt-fill"></i><div><small>{{ $t('footer.visit') }}</small><b>{{ c.site.addressShort }}</b></div></RouterLink>
      </div>

      <div class="foot-grid">
        <div class="fcol brand-col">
          <RouterLink to="/" :aria-label="$t('brand.homeAria')"><BrandLogo on-dark /></RouterLink>
          <p>{{ $t('footer.about') }}</p>
          <div class="socials">
            <a :href="wa()" target="_blank" rel="noopener" :aria-label="$t('footer.social.whatsapp')" :title="$t('footer.social.whatsapp')"><i class="bi bi-whatsapp"></i></a>
            <a :href="'mailto:' + c.site.email" :aria-label="$t('footer.social.email')" :title="$t('footer.social.email')"><i class="bi bi-envelope"></i></a>
            <a :href="'tel:' + c.site.phones[0].href" :aria-label="$t('footer.social.call')" :title="$t('footer.social.call')"><i class="bi bi-telephone"></i></a>
            <a :href="c.yards[0].map" target="_blank" rel="noopener" :aria-label="$t('footer.social.map')" :title="$t('footer.social.map')"><i class="bi bi-geo-alt"></i></a>
            <a v-for="s in c.site.socials || []" :key="s.url" :href="s.url" target="_blank" rel="noopener" :aria-label="s.label" :title="s.label"><i class="bi" :class="s.icon"></i></a>
          </div>
          <RouterLink to="/license" class="lic-badge"><i class="bi bi-patch-check-fill"></i> {{ $t('footer.licensed', { no: c.site.license }) }}</RouterLink>
        </div>
        <div class="fcol">
          <h4>{{ $t('footer.quick') }}</h4>
          <ul><li v-for="q in quick" :key="q[0]"><RouterLink :to="q[0]">{{ $t(q[1]) }}</RouterLink></li></ul>
        </div>
        <div class="fcol">
          <h4>{{ $t('footer.services') }}</h4>
          <ul>
            <li v-for="s in c.services" :key="s.slug"><RouterLink :to="'/services/' + s.slug">{{ s.name }}</RouterLink></li>
            <li><RouterLink to="/products">{{ $t('nav.allMaterials') }}</RouterLink></li>
            <li><RouterLink to="/fleet">{{ $t('footer.fleet') }}</RouterLink></li>
          </ul>
        </div>
        <div class="fcol">
          <h4>{{ $t('footer.contact') }}</h4>
          <ul class="f-info">
            <li><i class="bi bi-geo-alt"></i><span>{{ c.site.address }}</span></li>
            <li v-for="ph in c.site.phones" :key="ph.href"><i class="bi bi-telephone"></i><a :href="'tel:' + ph.href"><span class="ltr">{{ ph.label }}</span></a></li>
            <li><i class="bi bi-envelope"></i><a :href="'mailto:' + c.site.email"><span class="ltr">{{ c.site.email }}</span></a></li>
            <li><i class="bi bi-clock"></i><span>{{ c.site.hours }}</span></li>
          </ul>
          <form class="news" novalidate @submit.prevent="subscribe">
            <label for="news-email">{{ $t('footer.news.title') }}</label>
            <div class="news-row" :class="{ bad: err }">
              <input id="news-email" v-model="email" type="email" dir="ltr" autocomplete="email" :placeholder="$t('footer.news.ph')" :aria-invalid="!!err" :aria-describedby="err ? 'news-err' : undefined" @input="err = ''" />
              <input v-model="hp" class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <button type="submit" :disabled="busy" :aria-label="$t('footer.news.btn')" :title="$t('footer.news.btn')"><span v-if="busy" class="spin" aria-hidden="true"></span><i v-else class="bi bi-send-fill"></i></button>
            </div>
            <small v-if="err" id="news-err" class="news-err">{{ err }}</small>
            <small v-else class="news-note">{{ $t('footer.news.note') }}</small>
          </form>
        </div>
      </div>

      <div class="foot-group">
        <span>{{ $t('footer.group') }}</span>
        <b v-for="g in c.group" :key="g.icon" :class="{ self: g.self }">{{ g.name }}</b>
      </div>
      <div class="legal">
        <span>{{ $t('footer.rights', { year, name: c.site.name }) }}</span>
        <nav class="legal-links" :aria-label="$t('footer.legalNav')">
          <RouterLink to="/privacy">{{ $t('footer.privacy') }}</RouterLink>
          <RouterLink to="/terms">{{ $t('footer.terms') }}</RouterLink>
          <span>{{ $t('footer.licenseLine', { no: c.site.license, reg: c.site.reg }) }}</span>
        </nav>
        <button type="button" class="to-top" :class="{ show: showTop }" @click="toTop"><i class="bi bi-arrow-up"></i> {{ $t('common.backToTop') }}</button>
      </div>
    </div>
  </footer>
</template>
