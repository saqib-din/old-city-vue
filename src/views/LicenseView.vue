<script setup>
import { computed, ref, onMounted, onBeforeUnmount, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { license as L, licensePdf, parseDmy } from '../data/license'
import PageHero from '../components/PageHero.vue'
// pdf.js is heavy: load the viewer only when the document section comes near the screen
const PdfViewer = defineAsyncComponent(() => import('../components/PdfViewer.vue'))
import CtaBand from '../components/CtaBand.vue'

const docBox = ref(null)
const showDoc = ref(false)
let io
onMounted(() => {
  if (location.hash === '#document' || !('IntersectionObserver' in window)) { showDoc.value = true; return }
  io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { showDoc.value = true; io.disconnect() } }, { rootMargin: '600px 0px' })
  io.observe(docBox.value)
})
onBeforeUnmount(() => io && io.disconnect())

const { locale } = useI18n()
const other = computed(() => (locale.value === 'ar' ? 'en' : 'ar'))
/** value in the current language (bilingual fields are { en, ar }) */
const v = (x) => (x && typeof x === 'object' ? x[locale.value] : x)
/** the same value as printed in the other language, if it differs */
const alt = (x) => (x && typeof x === 'object' && x[other.value] !== x[locale.value] ? x[other.value] : '')

const DAY = 86400000
const issued = parseDmy(L.issueDate).getTime() - DAY + 1000
const expires = parseDmy(L.expiryDate).getTime()
const now = Date.now()
const valid = now <= expires
const daysLeft = Math.max(0, Math.ceil((expires - now) / DAY))
const elapsed = Math.min(100, Math.max(0, ((now - issued) / (expires - issued)) * 100))

// icon · label key · value · options (num = digits, wide = spans two columns)
const sections = [
  { key: 'details', icon: 'bi-card-heading', rows: [
    ['bi-hash', 'licenseNo', L.licenseNo, { num: 1 }],
    ['bi-diagram-3', 'mainLicenseNo', L.mainLicenseNo, { num: 1 }],
    ['bi-journal-text', 'registerNo', L.registerNo, { num: 1 }],
    ['bi-building', 'companyName', L.companyName, { wide: 1 }],
    ['bi-calendar-check', 'issueDate', L.issueDate, { num: 1 }],
    ['bi-shop', 'businessName', L.businessName, { wide: 1 }],
    ['bi-calendar-x', 'expiryDate', L.expiryDate, { num: 1 }],
    ['bi-bank', 'category', L.category, {}],
    ['bi-briefcase', 'legalType', L.legalType, { wide: 1 }]
  ] },
  { key: 'address', icon: 'bi-geo-alt', rows: [
    ['bi-geo-alt', 'addressText', L.address.text, { wide: 1, ar: 1, note: 1 }],
    ['bi-map', 'parcelId', L.address.parcelId, { num: 1 }],
    ['bi-phone', 'mobile', L.address.mobile, { num: 1 }],
    ['bi-envelope', 'email', L.address.email, { num: 1 }]
  ] },
  { key: 'register', icon: 'bi-journal-bookmark', rows: [
    ['bi-journal-text', 'registerNo', L.register.registerNo, { num: 1 }],
    ['bi-diagram-3', 'mainLicenseNo', L.register.mainLicenseNo, { num: 1 }],
    ['bi-calendar-check', 'regDate', L.register.regDate, { num: 1 }],
    ['bi-calendar-x', 'expiryDate', L.register.expiryDate, { num: 1 }],
    ['bi-cash-stack', 'paidCapital', L.register.paidCapital, { num: 1, suffix: L.register.currency }],
    ['bi-pie-chart', 'shares', L.register.shares, { num: 1 }],
    ['bi-currency-exchange', 'currency', L.register.currency, {}]
  ] },
  { key: 'receipt', icon: 'bi-receipt-cutoff', rows: [
    ['bi-receipt', 'receiptNo', L.receipt.receiptNo, { num: 1 }],
    ['bi-calendar-event', 'receiptDate', L.receipt.receiptDate, { num: 1 }],
    ['bi-file-earmark-check', 'procedure', L.receipt.procedure, {}],
    ['bi-ticket-perforated', 'pvNo', L.receipt.pvNo, { num: 1 }],
    ['bi-credit-card', 'paymentMode', L.receipt.paymentMode, {}],
    ['bi-printer', 'printed', L.printed, { num: 1 }],
    ['bi-cash-coin', 'amount', L.receipt.amountInWords, { wide: 1 }]
  ] }
]
</script>

<template>
  <PageHero img="plant-4" :eyebrow="$t('license.hero.eyebrow')" :title="$t('license.hero.title')" :accent="$t('license.hero.accent')" :lead="$t('license.hero.lead', { company: v(L.companyName), no: L.licenseNo })" :crumbs="[{ label: $t('license.crumbAbout'), to: '/about' }, { label: $t('nav.license') }]" />

  <section class="section">
    <div class="container">
      <!-- status -->
      <div class="lic-status" v-reveal>
        <div class="lic-seal" aria-hidden="true"><i class="bi bi-patch-check-fill"></i></div>
        <div class="lic-id">
          <small>{{ $t('license.fields.licenseNo') }}</small>
          <b class="ltr">{{ L.licenseNo }}</b>
          <div class="names"><span lang="en">{{ L.companyName.en }}</span><span lang="ar" dir="rtl">{{ L.companyName.ar }}</span></div>
        </div>
        <div class="lic-valid">
          <span class="badge" :class="valid ? 'ok' : 'bad'"><span class="dot"></span>{{ valid ? $t('license.status.valid') : $t('license.status.expired') }}</span>
          <p>
            <template v-if="valid">{{ $t('license.status.validUntil', { date: '' }) }}<b class="ltr">{{ L.expiryDate }}</b> · {{ $t('license.status.daysLeft', { n: daysLeft }) }}</template>
            <template v-else>{{ $t('license.status.expiredOn', { date: '' }) }}<b class="ltr">{{ L.expiryDate }}</b></template>
          </p>
          <div class="lic-bar" role="progressbar" :aria-valuenow="Math.round(elapsed)" aria-valuemin="0" aria-valuemax="100" :aria-label="$t('license.status.validUntil', { date: L.expiryDate })"><span :style="{ width: elapsed + '%' }"></span></div>
        </div>
      </div>
      <p class="lic-verify" v-reveal><i class="bi bi-shield-check"></i><span>{{ $t('license.status.verify') }}</span></p>

      <!-- key/value sections -->
      <template v-for="s in sections" :key="s.key">
        <h2 class="lic-h" v-reveal><i class="bi" :class="s.icon"></i>{{ $t('license.sections.' + s.key) }}</h2>
        <div class="kv-grid">
          <div v-for="(r, i) in s.rows" :key="r[1] + i" class="kv" :class="{ wide: r[3].wide }" v-reveal="i % 3">
            <i class="bi" :class="r[0]"></i>
            <div>
              <small>{{ $t('license.fields.' + r[1]) }}</small>
              <b v-if="r[3].ar" lang="ar" dir="rtl">{{ r[2] }}</b>
              <b v-else-if="r[3].num"><span class="ltr">{{ r[2] }}</span><template v-if="r[3].suffix">{{ '\u00a0' + v(r[3].suffix) }}</template></b>
              <b v-else>{{ v(r[2]) }}</b>
              <em v-if="r[3].note">{{ $t('license.fields.addressNote') }}</em>
              <em v-else-if="alt(r[2])" :lang="other" :dir="other === 'ar' ? 'rtl' : 'ltr'">{{ alt(r[2]) }}</em>
            </div>
          </div>
        </div>

        <!-- activities + members follow the license details -->
        <template v-if="s.key === 'details'">
          <h2 class="lic-h" v-reveal><i class="bi bi-list-check"></i>{{ $t('license.sections.activities') }}</h2>
          <div v-for="(a, i) in L.activities" :key="i" class="act-row" v-reveal>
            <div><b>{{ v(a) }}</b><span :lang="other">{{ alt(a) }}</span></div>
            <span class="badge ok"><span class="dot"></span>{{ v(a.status) }}</span>
          </div>

          <h2 class="lic-h" v-reveal><i class="bi bi-people"></i>{{ $t('license.sections.members') }}</h2>
          <div class="grid g2">
            <article v-for="(m, i) in L.members" :key="m.no" class="member" v-reveal="i">
              <div class="avatar" aria-hidden="true"><i class="bi" :class="m.share ? 'bi-buildings' : 'bi-person-badge'"></i></div>
              <div>
                <h3>{{ v(m.name) }}</h3>
                <p class="alt-name" :lang="other" :dir="other === 'ar' ? 'rtl' : 'ltr'">{{ alt(m.name) }}</p>
                <dl>
                  <dt>{{ $t('license.fields.personNo') }}</dt><dd><span class="ltr">{{ m.no }}</span></dd>
                  <dt>{{ $t('license.fields.role') }}</dt><dd>{{ v(m.role) }}</dd>
                  <dt>{{ $t('license.fields.nationality') }}</dt><dd>{{ v(m.nationality) }}</dd>
                  <template v-if="m.share"><dt>{{ $t('license.fields.share') }}</dt><dd><span class="ltr">{{ m.share }}</span></dd></template>
                </dl>
              </div>
            </article>
          </div>
        </template>
      </template>

      <!-- original document -->
      <h2 id="document" class="lic-h" v-reveal><i class="bi bi-file-earmark-pdf"></i>{{ $t('license.sections.document') }}</h2>
      <div class="doc-intro"><p>{{ $t('license.docIntro') }}</p></div>
      <div ref="docBox">
        <PdfViewer v-if="showDoc" :src="licensePdf.src" :file-name="licensePdf.fileName" />
        <div v-else class="pv-skel" aria-hidden="true"><i class="h"></i><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  </section>

  <CtaBand />
</template>
