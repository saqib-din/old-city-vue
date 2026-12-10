<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { LOCALES, setLocale } from '../i18n'

const { locale } = useI18n()
const open = ref(false)
const root = ref(null)
const current = () => LOCALES.find((l) => l.code === locale.value) || LOCALES[0]
function pick(code) { setLocale(code); open.value = false }
const onDoc = (e) => { if (root.value && !root.value.contains(e.target)) open.value = false }
const onKey = (e) => { if (e.key === 'Escape') open.value = false }
onMounted(() => { document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey) })
</script>

<template>
  <div ref="root" class="lang" :class="{ open }">
    <button class="lang-btn" type="button" aria-haspopup="menu" :aria-expanded="open" :aria-label="$t('nav.chooseLanguage')" :title="$t('nav.language')" @click="open = !open">
      <i class="bi bi-globe2"></i> {{ current().short }} <i class="bi bi-chevron-down"></i>
    </button>
    <ul class="lang-menu" role="menu">
      <li v-for="l in LOCALES" :key="l.code">
        <button type="button" role="menuitemradio" :aria-checked="locale === l.code" :lang="l.code" @click="pick(l.code)">
          <em>{{ l.short }}</em> {{ l.label }} <i v-if="locale === l.code" class="bi bi-check2"></i>
        </button>
      </li>
    </ul>
  </div>
</template>
