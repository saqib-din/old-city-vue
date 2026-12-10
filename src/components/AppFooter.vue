<script setup>
import { site, materials, services, group, deliveryAreas, waLink } from '../data/site'
import BrandLogo from './BrandLogo.vue'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="foot-bg"><img src="/img/plant-2.jpg" alt="" loading="lazy" /></div>
    <div class="container">
      <div class="foot-contact">
        <a :href="'tel:' + site.phones[0].href" class="fc"><i class="bi bi-telephone-fill"></i><div><small>Call the yard</small><b>{{ site.phones[0].label }}</b></div></a>
        <a :href="waLink()" target="_blank" rel="noopener" class="fc"><i class="bi bi-whatsapp"></i><div><small>WhatsApp a quote</small><b>{{ site.whatsappLabel }}</b></div></a>
        <RouterLink to="/contact" class="fc"><i class="bi bi-geo-alt-fill"></i><div><small>Visit us</small><b>{{ site.addressShort }}</b></div></RouterLink>
      </div>

      <div class="foot-grid">
        <div>
          <RouterLink to="/"><BrandLogo on-dark /></RouterLink>
          <p>Sand, gravel, road base and aggregate supplier in Dubai — with our own wash plant, crusher, tipper fleet and heavy equipment.</p>
          <div class="socials">
            <a :href="waLink()" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
            <a :href="'mailto:' + site.email" aria-label="Email"><i class="bi bi-envelope"></i></a>
            <a :href="'tel:' + site.phones[0].href" aria-label="Call"><i class="bi bi-telephone"></i></a>
          </div>
          <RouterLink to="/license" class="lic-badge"><i class="bi bi-patch-check-fill"></i> Licensed · Trade License {{ site.license }}</RouterLink>
        </div>
        <div>
          <h4>Materials</h4>
          <ul><li v-for="m in materials" :key="m.slug"><RouterLink :to="'/products/' + m.slug">{{ m.name }}</RouterLink></li></ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li v-for="s in services" :key="s.slug"><RouterLink :to="'/services/' + s.slug">{{ s.name }}</RouterLink></li>
            <li><RouterLink to="/fleet">Fleet &amp; equipment</RouterLink></li>
            <li><RouterLink to="/about">About us</RouterLink></li>
            <li><RouterLink to="/license">Trade license</RouterLink></li>
            <li><RouterLink to="/faq">FAQ</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><RouterLink to="/contact"><i class="bi bi-geo-alt"></i>{{ site.address }}</RouterLink></li>
            <li v-for="ph in site.phones" :key="ph.href"><a :href="'tel:' + ph.href"><i class="bi bi-telephone"></i>{{ ph.label }}</a></li>
            <li><a :href="'mailto:' + site.email"><i class="bi bi-envelope"></i>{{ site.email }}</a></li>
            <li><i class="bi bi-clock"></i>{{ site.hours }}</li>
            <li><i class="bi bi-truck"></i>{{ deliveryAreas.join(' · ') }}</li>
          </ul>
        </div>
      </div>
      <div class="foot-group">
        <span>Part of the group</span>
        <b v-for="g in group" :key="g.name" :class="{ self: g.self }">{{ g.name }}</b>
      </div>
      <div class="legal">
        <span>© {{ year }} {{ site.name }}. All rights reserved.</span>
        <span>Trade License {{ site.license }} · Reg No {{ site.reg }}</span>
      </div>
    </div>
  </footer>
</template>
