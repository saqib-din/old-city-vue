<script setup>
// onDark: always use the light-ink version (e.g. on the dark footer)
defineProps({ onDark: Boolean })
</script>

<template>
  <span class="logo">
    <template v-if="onDark">
      <img src="/img/logo-mark-light.png" alt="Old City Sand Washing logo" width="129" height="44" />
    </template>
    <template v-else>
      <img class="logo-on-light" src="/img/logo-mark.png" alt="Old City Sand Washing logo" width="129" height="44" />
      <img class="logo-on-dark" src="/img/logo-mark-light.png" alt="Old City Sand Washing logo" width="129" height="44" />
    </template>
    <span class="lt"><strong>OLD CITY</strong><small>SAND WASHING LLC</small></span>
  </span>
</template>
