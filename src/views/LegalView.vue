<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent } from '../data/content'
import PageHero from '../components/PageHero.vue'

const props = defineProps({ doc: { type: String, required: true } }) // privacy | terms
const { tm, rt } = useI18n()
const c = useContent()
const sections = computed(() => tm(`legal.${props.doc}.sections`).map((s) => ({ h: rt(s.h), p: rt(s.p) })))
</script>

<template>
  <PageHero img="plant-2" pos="center 30%" :eyebrow="$t('legal.eyebrow')" :title="$t(`legal.${doc}.title`)" :lead="$t(`legal.${doc}.lead`)" :crumbs="[{ label: $t(`legal.${doc}.title`) }]" />
  <section class="section">
    <div class="container legal-doc">
      <p class="legal-updated"><i class="bi bi-calendar3"></i> {{ $t('legal.updated', { date: $t('legal.date') }) }}</p>
      <article v-for="(s, i) in sections" :key="i" v-reveal>
        <h2><em class="ltr">{{ String(i + 1).padStart(2, '0') }}</em>{{ s.h }}</h2>
        <p>{{ s.p }}</p>
      </article>
      <div class="legal-contact card" v-reveal>
        <span class="icon-box"><i class="bi bi-envelope"></i></span>
        <div><b>{{ $t('legal.questions') }}</b><p><a :href="'mailto:' + c.site.email" class="ltr">{{ c.site.email }}</a> · <a :href="'tel:' + c.site.phones[0].href" class="ltr">{{ c.site.phones[0].label }}</a></p></div>
      </div>
    </div>
  </section>
</template>
