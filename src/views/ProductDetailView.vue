<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { materials, trucks, site, waLink } from '../data/site'
import PageHero from '../components/PageHero.vue'
import ProductCard from '../components/ProductCard.vue'
import QuoteTool from '../components/QuoteTool.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const p = computed(() => materials.find((x) => x.slug === route.params.slug))
const others = computed(() => materials.filter((x) => x.slug !== route.params.slug && x.cat === p.value?.cat).slice(0, 3))
const heroImg = computed(() => p.value?.hero || (p.value?.cat === 'sand' ? '/img/plant-5.jpg' : '/img/plant-4.jpg'))

watchEffect(() => {
  if (p.value) document.title = `${p.value.name} Supplier in Dubai | ${site.name}`
})
</script>

<template>
  <NotFoundView v-if="!p" />
  <template v-else>
    <PageHero :img="heroImg" :eyebrow="p.cat === 'sand' ? 'Sand' : 'Road base & aggregate'" :title="p.name" :lead="p.short" :crumbs="[{ label: 'Materials', to: '/products' }, { label: p.name }]">
      <div class="btn-row">
        <a :href="waLink(`Hello Old City, I need a price for ${p.name}.`)" target="_blank" rel="noopener" class="btn btn-primary"><i class="bi bi-whatsapp"></i> Get a price</a>
        <a :href="'tel:' + site.phones[0].href" class="btn btn-glass"><i class="bi bi-telephone"></i> {{ site.phones[0].label }}</a>
      </div>
    </PageHero>

    <section class="section">
      <div class="container detail">
        <div>
          <div class="block" v-reveal>
            <div class="intro-row">
              <div class="sp-sample"><img :src="p.img" :alt="p.name" /></div>
              <div>
                <div class="eyebrow">{{ p.aka }}</div>
                <h2 style="font-size:1.6rem;margin-bottom:12px">The material</h2>
                <p>{{ p.overview }}</p>
              </div>
            </div>
          </div>

          <div v-if="p.grades" class="block grid g2">
            <div v-for="(g, i) in p.grades" :key="g.t" class="card grade" v-reveal="i"><b>{{ g.t }}</b><p>{{ g.d }}</p></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>01</em> Specification</h2>
            <div class="spec"><div v-for="s in p.spec" :key="s.k"><span>{{ s.k }}</span><b>{{ s.v }}</b></div></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>02</em> Applications</h2>
            <div class="chips"><span v-for="u in p.uses" :key="u"><i class="bi bi-check2"></i> {{ u }}</span></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>03</em> Delivery</h2>
            <div class="mini-fleet">
              <div v-for="t in trucks" :key="t.key" class="mf">
                <img :src="t.img" :alt="t.name" loading="lazy" />
                <div><b>{{ t.name }} · {{ t.m3 }} m³</b><small>≈ {{ Math.round(t.m3 * p.density) }} t of {{ p.name.toLowerCase() }}</small></div>
              </div>
            </div>
          </div>

          <div class="block" style="margin-bottom:0">
            <h2 v-reveal><em>04</em> Questions</h2>
            <FaqList :items="p.faqs" />
          </div>
        </div>

        <aside class="detail-side">
          <div class="card price-card">
            <small>Minimum order</small>
            <h3>{{ p.slug === 'road-base' ? '20 m³' : '3 m³' }}</h3>
            <p>Price depends on grade, quantity and delivery location. Send the details and get a price the same day.</p>
          </div>
          <QuoteTool :material="p.slug" compact />
        </aside>
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <div class="sec-row">
          <div class="sec-head"><div class="eyebrow">Related</div><h2>Other <span class="accent">materials</span></h2></div>
          <RouterLink to="/products" class="btn btn-outline">All materials</RouterLink>
        </div>
        <div class="mat-grid"><ProductCard v-for="(o, i) in others" :key="o.slug" :p="o" :delay="i" /></div>
      </div>
    </section>

    <CtaBand pad />
  </template>
</template>
