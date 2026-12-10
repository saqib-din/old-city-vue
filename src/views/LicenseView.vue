<script setup>
import { site } from '../data/site'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <PageHero eyebrow="Certified & Registered" title="Trade" accent="License" :lead="`Certified trade license & registration documents for OLD CITY SAND WASHING L.L.C — License No: ${site.license}.`" :crumbs="[{ label: 'About', to: '/about' }, { label: 'Trade License' }]" />
  <section style="padding-top:20px">
    <div class="wrap">
      <div class="license-actions" v-reveal>
        <a class="btn btn-gold btn-sm" href="/license.pdf" target="_blank" rel="noopener" download><i class="bi bi-download"></i> Download License</a>
        <a class="btn btn-ghost btn-sm" href="/license.pdf" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Open PDF</a>
      </div>
      <div class="license-box" v-reveal>
        <iframe src="/license.pdf" title="Old City Trade License PDF"></iframe>
        <div class="license-meta">
          <span>Issued: <b>{{ site.licenseIssued }}</b></span>
          <span>Expires: <b>{{ site.licenseExpires }}</b></span>
          <span>Commercial License No: <b>{{ site.license }}</b></span>
          <span>Reg No: <b>{{ site.reg }}</b></span>
        </div>
      </div>
    </div>
  </section>
  <CtaBand />
</template>
