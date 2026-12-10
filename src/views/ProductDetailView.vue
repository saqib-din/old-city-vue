<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'
import { applyMeta } from '../router'
import PageHero from '../components/PageHero.vue'
import ProductCard from '../components/ProductCard.vue'
import QuoteTool from '../components/QuoteTool.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const { t } = useI18n()
const route = useRoute()
const c = useContent()
const wa = useWa()
const p = computed(() => c.value.findMaterial(route.params.slug))
const others = computed(() => c.value.materials.filter((x) => x.slug !== route.params.slug && x.cat === p.value?.cat).slice(0, 3))
const heroImg = computed(() => (p.value?.slug === 'recycled-road-base' ? 'plant-1' : p.value?.cat === 'sand' ? 'plant-5' : 'plant-4'))

watchEffect(() => {
  if (route.name !== 'product') return
  applyMeta(route, p.value ? t('meta.productTitle', { name: p.value.name }) : t('meta.titles.notfound'))
})
</script>

<template>
  <NotFoundView v-if="!p" />
  <template v-else>
    <PageHero :img="heroImg" :eyebrow="p.cat === 'sand' ? $t('common.sand') : $t('common.aggregate')" :title="p.name" :lead="p.short" :crumbs="[{ label: $t('nav.materials'), to: '/products' }, { label: p.name }]">
      <div class="btn-row">
        <a :href="wa('wa.product', { name: p.name })" target="_blank" rel="noopener" class="btn btn-primary"><i class="bi bi-whatsapp"></i> {{ $t('common.getAPrice') }}</a>
        <a :href="'tel:' + c.site.phones[0].href" class="btn btn-glass"><i class="bi bi-telephone"></i> <span class="ltr">{{ c.site.phones[0].label }}</span></a>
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
                <h2 style="font-size:1.7rem;margin-bottom:12px">{{ $t('product.theMaterial') }}</h2>
                <p>{{ p.overview }}</p>
              </div>
            </div>
          </div>

          <div v-if="p.grades" class="block grid g2">
            <div v-for="(g, i) in p.grades" :key="i" class="card grade" v-reveal="i"><b>{{ g.t }}</b><p>{{ g.d }}</p></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>01</em> {{ $t('product.specification') }}</h2>
            <div class="spec"><div v-for="(s, i) in p.spec" :key="i"><span>{{ s.k }}</span><b>{{ s.v }}</b></div></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>02</em> {{ $t('product.applications') }}</h2>
            <div class="chips"><span v-for="u in p.uses" :key="u"><i class="bi bi-check2"></i> {{ u }}</span></div>
          </div>

          <div class="block" v-reveal>
            <h2><em>03</em> {{ $t('product.delivery') }}</h2>
            <div class="mini-fleet">
              <div v-for="tr in c.trucks" :key="tr.key" class="mf">
                <img :src="tr.img" :alt="tr.name" loading="lazy" />
                <div><b>{{ tr.name }} · {{ tr.m3 }} m³</b><small>{{ $t('product.perTruck', { t: Math.round(tr.m3 * p.density), name: p.name }) }}</small></div>
              </div>
            </div>
          </div>

          <div class="block" style="margin-bottom:0">
            <h2 v-reveal><em>04</em> {{ $t('product.questions') }}</h2>
            <FaqList :items="p.faqs" />
          </div>
        </div>

        <aside class="detail-side">
          <div class="card price-card">
            <small>{{ $t('product.minOrder') }}</small>
            <h3><span class="ltr">{{ p.slug === 'road-base' ? '20 m³' : '3 m³' }}</span></h3>
            <p>{{ $t('product.priceNote') }}</p>
          </div>
          <QuoteTool :material="p.slug" compact />
        </aside>
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <div class="sec-row">
          <div class="sec-head"><div class="eyebrow">{{ $t('product.related') }}</div><h2>{{ $t('product.other') }} <span class="accent">{{ $t('product.otherAccent') }}</span></h2></div>
          <RouterLink to="/products" class="btn btn-outline">{{ $t('common.allMaterials') }}</RouterLink>
        </div>
        <div class="mat-grid"><ProductCard v-for="(o, i) in others" :key="o.slug" :p="o" :delay="i" /></div>
      </div>
    </section>

    <CtaBand pad />
  </template>
</template>
