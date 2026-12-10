<script setup>
import { reactive, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import { api } from '../api'
import { toast } from '../composables/toast'
import PageHero from '../components/PageHero.vue'

const { t, locale } = useI18n()
const c = useContent()
const wa = useWa()
const sep = computed(() => (locale.value === 'ar' ? '، ' : ' · '))

const f = reactive({ name: '', phone: '', email: '', message: '', website: '' })
const touched = reactive({})
const busy = ref(false)
const sent = ref(false)

const rules = {
  name: (v) => (v.trim().length < 2 ? 'required' : ''),
  phone: (v) => (!v.trim() ? 'required' : !/^\+?[0-9\s-]{9,15}$/.test(v.trim()) ? 'phone' : ''),
  email: (v) => (!v.trim() ? 'required' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'email' : ''),
  message: (v) => (v.trim().length < 5 ? 'message' : '')
}
const errors = computed(() => Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](f[k])])))
const show = (k) => touched[k] && errors.value[k]
const msg = (k) => t('contact.form.errors.' + errors.value[k])

async function submit() {
  Object.keys(rules).forEach((k) => (touched[k] = true))
  const bad = Object.keys(rules).find((k) => errors.value[k])
  if (bad) { document.getElementById('c-' + bad)?.focus(); return }
  busy.value = true
  try {
    await api('/contact', { method: 'POST', body: { ...f, lang: locale.value } })
    toast(t('contact.form.success'), 'success')
    sent.value = true
    Object.assign(f, { name: '', phone: '', email: '', message: '' })
    Object.keys(touched).forEach((k) => delete touched[k])
  } catch {
    toast(t('contact.form.failed'), 'error', 6000)
  } finally {
    busy.value = false
  }
}
const waMessage = () => wa('wa.contact', { name: f.name, phone: f.phone, email: f.email, message: f.message })
</script>

<template>
  <PageHero img="plant-1" pos="70% center" :eyebrow="$t('contact.hero.eyebrow')" :title="$t('contact.hero.title')" :accent="$t('contact.hero.accent')" :lead="$t('contact.hero.lead')" :crumbs="[{ label: $t('nav.contact') }]">
    <div class="btn-row">
      <a :href="wa()" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i> {{ $t('contact.chatWa') }}</a>
      <a :href="'tel:' + c.site.phones[0].href" class="btn btn-glass"><i class="bi bi-telephone"></i> {{ $t('contact.callNow') }}</a>
    </div>
  </PageHero>

  <section class="section">
    <div class="container contact2">
      <!-- left: info cards -->
      <div class="ci-col">
        <a :href="'tel:' + c.site.phones[0].href" class="ci-card" v-reveal>
          <span class="ci-ic"><i class="bi bi-telephone"></i></span>
          <div><small>{{ $t('contact.cards.phone') }}</small><b class="ltr">{{ c.site.phones[0].label }}</b><span class="ltr">{{ c.site.phones[1].label }}</span></div>
          <i class="bi bi-arrow-right ci-go" aria-hidden="true"></i>
        </a>
        <a :href="'mailto:' + c.site.email" class="ci-card" v-reveal="1">
          <span class="ci-ic"><i class="bi bi-envelope"></i></span>
          <div><small>{{ $t('contact.cards.email') }}</small><b class="ltr">{{ c.site.email }}</b><span>{{ $t('contact.form.sub') }}</span></div>
          <i class="bi bi-arrow-right ci-go" aria-hidden="true"></i>
        </a>
        <a :href="c.yards[0].map" target="_blank" rel="noopener" class="ci-card" v-reveal="2">
          <span class="ci-ic"><i class="bi bi-geo-alt"></i></span>
          <div><small>{{ $t('contact.cards.address') }}</small><b>{{ c.site.address }}</b><span>{{ $t('common.getDirections') }}</span></div>
          <i class="bi bi-arrow-up-right ci-go" aria-hidden="true"></i>
        </a>
        <div class="ci-card" v-reveal="3">
          <span class="ci-ic"><i class="bi bi-clock"></i></span>
          <div><small>{{ $t('contact.cards.hours') }}</small><b>{{ c.site.hours }}</b><span>{{ c.site.hoursNote }}</span></div>
        </div>
        <div class="ci-actions" v-reveal>
          <a :href="wa()" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i> {{ $t('contact.chatWa') }}</a>
          <a v-for="ph in c.site.phones" :key="ph.href" :href="'tel:' + ph.href" class="btn btn-outline"><i class="bi bi-telephone"></i> <span class="ltr">{{ ph.label }}</span></a>
        </div>
      </div>

      <!-- right: form -->
      <div class="form-card" v-reveal="1">
        <h2>{{ $t('contact.form.title') }}</h2>
        <p>{{ $t('contact.form.sub') }}</p>
        <form novalidate @submit.prevent="submit">
          <div class="ff-row">
            <div class="ff" :class="{ bad: show('name') }">
              <input id="c-name" v-model="f.name" type="text" placeholder=" " autocomplete="name" :aria-invalid="!!show('name')" aria-describedby="e-name" @blur="touched.name = true" />
              <label for="c-name">{{ $t('contact.form.name') }}</label>
              <small id="e-name" class="ff-err">{{ show('name') ? msg('name') : '' }}</small>
            </div>
            <div class="ff" :class="{ bad: show('phone') }">
              <input id="c-phone" v-model="f.phone" type="tel" dir="ltr" placeholder=" " autocomplete="tel" maxlength="16" :aria-invalid="!!show('phone')" aria-describedby="e-phone" @blur="touched.phone = true" />
              <label for="c-phone">{{ $t('contact.form.phone') }}</label>
              <small id="e-phone" class="ff-err">{{ show('phone') ? msg('phone') : '' }}</small>
            </div>
          </div>
          <div class="ff" :class="{ bad: show('email') }">
            <input id="c-email" v-model="f.email" type="email" dir="ltr" placeholder=" " autocomplete="email" :aria-invalid="!!show('email')" aria-describedby="e-email" @blur="touched.email = true" />
            <label for="c-email">{{ $t('contact.form.email') }}</label>
            <small id="e-email" class="ff-err">{{ show('email') ? msg('email') : '' }}</small>
          </div>
          <div class="ff" :class="{ bad: show('message') }">
            <textarea id="c-message" v-model="f.message" placeholder=" " maxlength="1000" rows="5" :aria-invalid="!!show('message')" aria-describedby="e-message" @blur="touched.message = true"></textarea>
            <label for="c-message">{{ $t('contact.form.message') }}</label>
            <small id="e-message" class="ff-err">{{ show('message') ? msg('message') : '' }}</small>
            <output class="ff-count ltr">{{ f.message.length }}/1000</output>
          </div>
          <input v-model="f.website" class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
          <button type="submit" class="btn btn-primary btn-block" :disabled="busy">
            <span v-if="busy" class="spin" aria-hidden="true"></span><i v-else class="bi bi-send"></i>
            {{ busy ? $t('contact.form.sending') : $t('contact.form.send') }}
          </button>
          <p class="form-note">{{ $t('contact.form.note') }} <a :href="waMessage()" target="_blank" rel="noopener">{{ $t('contact.form.orWhatsapp') }}</a></p>
          <p v-if="sent" class="form-ok" role="status"><i class="bi bi-check-circle-fill"></i> {{ $t('contact.form.success') }}</p>
        </form>
      </div>
    </div>
  </section>

  <section class="section tight" style="padding-top:0">
    <div class="container">
      <div class="map-card" v-reveal>
        <iframe :src="c.site.mapSrc" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" :title="$t('contact.mapTitle')"></iframe>
      </div>
      <div class="grid g2" style="margin-top:24px">
        <a v-for="(y, i) in c.yards" :key="i" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
          <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">{{ $t('common.getDirections') }} <i class="bi bi-arrow-up-right"></i></span></div>
        </a>
      </div>
      <div class="card info-strip" style="margin-top:24px" v-reveal>
        <div><small>{{ $t('contact.info.hours') }}</small><b>{{ c.site.hours }}</b><span>{{ c.site.hoursNote }}</span></div>
        <div><small>{{ $t('contact.info.areas') }}</small><b>{{ c.deliveryAreas.join(sep) }}</b></div>
        <div><small>{{ $t('contact.info.bans') }}</small><b>{{ c.truckBans.join(sep) }}</b></div>
        <div><small>{{ $t('contact.info.license') }}</small><b><RouterLink to="/license" class="ltr">{{ c.site.license }} · {{ c.site.reg }}</RouterLink></b></div>
      </div>
    </div>
  </section>
</template>
