<script setup>
import { site } from '../data/site'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
</script>

<template>
  <PageHero img="/img/plant-4.jpg" eyebrow="Certified & registered" title="Trade" accent="license." :lead="`Trade license and registration of ${site.name} — License No. ${site.license}.`" :crumbs="[{ label: 'About', to: '/about' }, { label: 'Trade License' }]" />
  <section class="section">
    <div class="container">
      <div class="license-actions">
        <a class="btn btn-primary btn-sm" href="/license.pdf" download><i class="bi bi-download"></i> Download license</a>
        <a class="btn btn-outline btn-sm" href="/license.pdf" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Open PDF</a>
      </div>
      <div class="license-box" v-reveal>
        <iframe src="/license.pdf" title="Old City trade license PDF"></iframe>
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
