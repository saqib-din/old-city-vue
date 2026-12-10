<script setup>
import { site, products, waLink } from '../data/site'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="foot">
        <div>
          <RouterLink to="/" class="brand">
            <img src="/logo.png" alt="Old City Logo" @error="$event.target.style.display = 'none'" />
            <span class="bt"><strong>OLD CITY</strong><small>SAND WASHING LLC</small></span>
          </RouterLink>
          <p>Dubai-based recycling and construction materials company, converting construction waste into high-quality
            sands and aggregates since {{ site.founded }}.</p>
          <div class="socials">
            <a :href="waLink()" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
            <a :href="'mailto:' + site.email" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
            <a :href="'tel:' + site.phones[0].href" aria-label="Call"><i class="bi bi-telephone-fill"></i></a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li>
              <RouterLink to="/">Home</RouterLink>
            </li>
            <li>
              <RouterLink to="/about">About Us</RouterLink>
            </li>
            <li>
              <RouterLink to="/products">Products</RouterLink>
            </li>
            <li>
              <RouterLink to="/license">Trade License</RouterLink>
            </li>
            <li>
              <RouterLink to="/faq">FAQ</RouterLink>
            </li>
            <li>
              <RouterLink to="/contact">Contact</RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h4>Materials</h4>
          <ul>
            <li v-for="p in products" :key="p.slug">
              <RouterLink :to="'/products/' + p.slug">{{ p.name }}</RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <RouterLink to="/contact"><i class="bi bi-geo-alt-fill"></i> {{ site.address }}</RouterLink>
            </li>
            <li v-for="ph in site.phones" :key="ph.href"><a :href="'tel:' + ph.href"><i
                  class="bi bi-telephone-fill"></i> {{ ph.label }}</a></li>
            <li><a :href="'mailto:' + site.email"><i class="bi bi-envelope-fill"></i> {{ site.email }}</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        <span>© {{ year }} {{ site.name }} · License: {{ site.license }} · Reg No: {{ site.reg }}. All rights
          reserved.</span>
        <span>{{ site.address }}</span>
      </div>
    </div>
  </footer>
</template>
