<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { products, site } from '../data/site'
import PageHero from '../components/PageHero.vue'
import ProductCard from '../components/ProductCard.vue'
import QuoteTool from '../components/QuoteTool.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const p = computed(() => products.find((x) => x.slug === route.params.slug))
const others = computed(() => products.filter((x) => x.slug !== route.params.slug && !x.service).slice(0, 3))

watchEffect(() => {
  if (p.value) document.title = `${p.value.title} | Old City Sand Washing L.L.C`
})
</script>

<template>
  <NotFoundView v-if="!p" />
  <template v-else>
    <PageHero :eyebrow="p.service ? 'Our Service' : 'Recycled Material'" :title="p.title" :lead="p.short" :crumbs="[{ label: 'Products', to: '/products' }, { label: p.name }]" />

    <section style="padding-top:20px">
      <div class="wrap pd">
        <div>
          <div class="swatch xl block" :class="p.swatch" v-reveal><i class="bi" :class="p.icon"></i></div>

          <div class="block" v-reveal>
            <h2>Overview</h2>
            <p>{{ p.overview }}</p>
          </div>

          <div class="block" v-reveal>
            <h2>{{ p.service ? 'What We Offer' : 'Typical Applications' }}</h2>
            <ul class="list" style="margin-bottom:0"><li v-for="u in p.uses" :key="u"><i class="bi bi-check-circle-fill"></i> {{ u }}</li></ul>
          </div>

          <div class="block">
            <h2 v-reveal>Key Benefits</h2>
            <div class="grid g3">
              <div v-for="(b, i) in p.benefits" :key="b.t" class="card" style="padding:26px" v-reveal="i">
                <div class="icon" style="width:48px;height:48px;font-size:1.25rem;margin-bottom:16px"><i class="bi" :class="b.icon"></i></div>
                <h3 style="font-size:1.05rem">{{ b.t }}</h3><p>{{ b.d }}</p>
              </div>
            </div>
          </div>

          <div class="block" style="margin-bottom:0">
            <h2 v-reveal>Common Questions</h2>
            <FaqList :items="p.faqs" />
          </div>
        </div>

        <aside class="pd-side">
          <div class="card flat" v-reveal>
            <h3 style="margin-bottom:14px">Quick Facts</h3>
            <ul class="facts">
              <li><span>Product</span><b>{{ p.name }}</b></li>
              <li><span>Best for</span><b>{{ p.bestFor }}</b></li>
              <li><span>Source</span><b>Recycled construction material</b></li>
              <li><span>Supply</span><b>UAE-wide delivery</b></li>
              <li><span>Yard</span><b>Ras Al Khor, Dubai</b></li>
              <li><span>License</span><b>{{ site.license }}</b></li>
            </ul>
          </div>
          <div>
            <h3 style="margin-bottom:14px" v-reveal>Request a Quote</h3>
            <QuoteTool :material="p.name" compact />
          </div>
        </aside>
      </div>
    </section>

    <section style="padding-top:0">
      <div class="wrap">
        <div class="sec-head" style="margin-bottom:40px"><h2 v-reveal>Explore Other <span class="grad">Materials</span></h2></div>
        <div class="grid g3"><ProductCard v-for="(o, i) in others" :key="o.slug" :p="o" :delay="i" /></div>
      </div>
    </section>

    <CtaBand />
  </template>
</template>
