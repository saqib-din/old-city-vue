<script setup>
import { reactive } from 'vue'
import { site, waLink } from '../data/site'
import PageHero from '../components/PageHero.vue'

const f = reactive({ name: '', email: '', phone: '', message: '' })
function submit() {
  const body = `Name: ${f.name}\nEmail: ${f.email}${f.phone ? '\nPhone: ' + f.phone : ''}\n\n${f.message}`
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Website enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <PageHero eyebrow="Contact Us" title="Let’s Supply Your" accent="Next Project" lead="Get in touch — we’d love to hear from you. We reply within 1–2 business days, and faster on WhatsApp." :crumbs="[{ label: 'Contact' }]" />

  <section style="padding-top:20px">
    <div class="wrap">
      <div class="grid g3" style="margin-bottom:24px">
        <a :href="waLink()" target="_blank" rel="noopener" class="card qc" v-reveal><div class="icon"><i class="bi bi-whatsapp"></i></div><h3>WhatsApp</h3><p>{{ site.whatsappLabel }}</p></a>
        <a :href="'tel:' + site.phones[0].href" class="card qc" v-reveal="1"><div class="icon"><i class="bi bi-telephone-fill"></i></div><h3>Call Us</h3><p>{{ site.phones[0].label }} / {{ site.phones[1].label }}</p></a>
        <a :href="'mailto:' + site.email" class="card qc" v-reveal="2"><div class="icon"><i class="bi bi-envelope-fill"></i></div><h3>Email</h3><p>{{ site.email }}</p></a>
      </div>

      <div class="contact">
        <div class="card flat" v-reveal>
          <h3 style="margin-bottom:22px">Office Information</h3>
          <ul class="info">
            <li><i class="bi bi-geo-alt-fill"></i><div><small>Location</small>{{ site.address }}</div></li>
            <li><i class="bi bi-telephone-fill"></i><div><small>Phone</small><a :href="'tel:' + site.phones[0].href">{{ site.phones[0].label }}</a> / <a :href="'tel:' + site.phones[1].href">{{ site.phones[1].label }}</a></div></li>
            <li><i class="bi bi-envelope-fill"></i><div><small>Email</small><a :href="'mailto:' + site.email">{{ site.email }}</a></div></li>
            <li><i class="bi bi-card-checklist"></i><div><small>License / Reg</small>{{ site.license }} · {{ site.reg }}</div></li>
          </ul>
          <div class="map"><iframe :src="site.mapSrc" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe></div>
        </div>

        <div class="card flat" v-reveal="1">
          <h3 style="margin-bottom:8px">Send Us a Message</h3>
          <p style="margin-bottom:24px">Fill out the form — it opens your email app with the message ready to send.</p>
          <form @submit.prevent="submit">
            <div class="field"><label for="c-name">Name</label><input id="c-name" v-model="f.name" type="text" placeholder="Your name" required /></div>
            <div class="field"><label for="c-email">Email</label><input id="c-email" v-model="f.email" type="email" placeholder="you@company.com" required /></div>
            <div class="field"><label for="c-phone">Phone (optional)</label><input id="c-phone" v-model="f.phone" type="tel" placeholder="+971 ..." /></div>
            <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" v-model="f.message" placeholder="Tell us what material and quantity you need..." required></textarea></div>
            <button type="submit" class="btn btn-gold btn-block"><i class="bi bi-send-fill"></i> Send Message</button>
            <div class="form-note">Prefer an instant reply? <a :href="waLink()" target="_blank" rel="noopener" style="color:var(--gold)">Message us on WhatsApp</a></div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
