<script setup>
// onDark: always use the light-ink logo (for dark photo backgrounds)
defineProps({ onDark: Boolean })
</script>

<template>
  <span class="logo">
    <template v-if="onDark">
      <img src="/img/logo-mark-light.png" :alt="$t('brand.logoAlt')" width="129" height="44" />
    </template>
    <template v-else>
      <img class="logo-on-light" src="/img/logo-mark.png" :alt="$t('brand.logoAlt')" width="129" height="44" />
      <img class="logo-on-dark" src="/img/logo-mark-light.png" :alt="$t('brand.logoAlt')" width="129" height="44" />
    </template>
    <span class="lt" lang="en"><strong>{{ $t('brand.line1') }}</strong><small>{{ $t('brand.line2') }}</small></span>
  </span>
</template>
