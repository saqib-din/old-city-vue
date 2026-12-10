<script setup>
import { reactive } from 'vue'
import { site, waLink, yards, deliveryAreas, truckBans } from '../data/site'
import PageHero from '../components/PageHero.vue'

const f = reactive({ name: '', phone: '', email: '', message: '' })
function submit() {
  const body = `Name: ${f.name}\nMobile: ${f.phone}\nEmail: ${f.email}\n\n${f.message}`
  window.open(waLink(`Hello Old City Sand Washing LLC\n${body}`), '_blank', 'noopener')
}
const steps = [
  { n: '01', t: 'Request a quote', d: 'Tell us the material and grade, quantity, delivery location and required date.' },
  { n: '02', t: 'Visit our yards', d: 'Ras Al Khor Industrial Area 1, Dubai and Al Sajaa Industrial Area, Sharjah.' },
  { n: '03', t: 'Where we deliver', d: 'Dubai, Jebel Ali and Sharjah — on our own fleet.' }
]
</script>

<template>
  <PageHero img="/img/fleet-6wheel.jpg" eyebrow="Contact" title="Talk to" accent="Old City." lead="Send the material, quantity in m³ and location — and get a price the same day." :crumbs="[{ label: 'Contact' }]" />

  <section class="section">
    <div class="container">
      <div class="grid g3" style="margin-bottom:24px">
        <a :href="'tel:' + site.phones[0].href" class="card qc" v-reveal><span class="icon-box"><i class="bi bi-telephone"></i></span><h3>Call us</h3><p>{{ site.phones[0].label }}<br />{{ site.phones[1].label }}</p></a>
        <a :href="waLink()" target="_blank" rel="noopener" class="card qc" v-reveal="1"><span class="icon-box"><i class="bi bi-whatsapp"></i></span><h3>WhatsApp</h3><p>{{ site.whatsappLabel }}<br />Fastest reply</p></a>
        <a :href="'mailto:' + site.email" class="card qc" v-reveal="2"><span class="icon-box"><i class="bi bi-envelope"></i></span><h3>Email</h3><p>{{ site.email }}<br />{{ site.hours }}</p></a>
      </div>

      <div class="contact-grid">
        <div class="card" style="padding:34px" v-reveal>
          <h3 style="font-size:1.35rem;margin-bottom:6px">Send a message</h3>
          <p style="margin-bottom:24px">We usually reply within the hour during working hours.</p>
          <form @submit.prevent="submit">
            <div class="grid g2" style="gap:14px">
              <div class="fld"><label for="c-name">Name *</label><input id="c-name" v-model="f.name" type="text" placeholder="Your name" required /></div>
              <div class="fld"><label for="c-phone">Mobile number * <output>{{ f.phone.length }}/10</output></label><input id="c-phone" v-model="f.phone" type="tel" maxlength="10" placeholder="05X XXX XXXX" required /></div>
            </div>
            <div class="fld"><label for="c-email">Email address *</label><input id="c-email" v-model="f.email" type="email" placeholder="you@company.com" required /></div>
            <div class="fld"><label for="c-msg">Message <output>{{ f.message.length }}/180</output></label><textarea id="c-msg" v-model="f.message" maxlength="180" placeholder="Material, quantity (m³), delivery location, date…"></textarea></div>
            <button type="submit" class="btn btn-primary btn-block"><i class="bi bi-send"></i> Send message</button>
            <p class="form-note">Opens WhatsApp with your message ready to send.</p>
          </form>
        </div>

        <div class="card" style="padding:34px" v-reveal="1">
          <div class="steps-v">
            <div v-for="s in steps" :key="s.n"><em>{{ s.n }}</em><div><b>{{ s.t }}</b><p>{{ s.d }}</p></div></div>
          </div>
          <div class="map"><iframe :src="site.mapSrc" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of Ras Al Khor Industrial Area 1"></iframe></div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:24px">
        <a v-for="(y, i) in yards" :key="y.name" :href="y.map" target="_blank" rel="noopener" class="card yard" v-reveal="i">
          <span class="icon-box"><i class="bi" :class="y.icon"></i></span>
          <div><small>{{ y.tag }}</small><h3>{{ y.name }}</h3><p>{{ y.address }}</p><span class="link-arrow">Get directions <i class="bi bi-arrow-up-right"></i></span></div>
        </a>
      </div>

      <div class="card info-strip" style="margin-top:24px" v-reveal>
        <div><small>Working hours</small><b>{{ site.hours }}</b><span>{{ site.hoursNote }}</span></div>
        <div><small>Delivery areas</small><b>{{ deliveryAreas.join(' · ') }}</b></div>
        <div><small>Truck restricted hours</small><b>{{ truckBans.join(' · ') }}</b></div>
        <div><small>License / Reg</small><b>{{ site.license }} · {{ site.reg }}</b></div>
      </div>
    </div>
  </section>
</template>
