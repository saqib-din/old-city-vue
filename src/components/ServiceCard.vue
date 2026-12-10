<script setup>
defineProps({
  s: { type: Object, required: true },
  index: { type: Number, default: 0 },
  delay: { type: Number, default: 0 }
})
</script>

<template>
  <RouterLink :to="'/services/' + s.slug" class="tile" v-reveal="delay">
    <img :src="s.hero" :alt="s.name" loading="lazy" />
    <div class="tile-top">
      <span class="tile-no">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="tile-ic"><i class="bi" :class="s.icon"></i></span>
    </div>
    <div class="tile-body">
      <small>{{ s.tag }}</small>
      <h3>{{ s.name }}</h3>
      <div class="tile-more">
        <div>
          <p>{{ s.short }}</p>
          <span class="link-arrow">{{ $t('common.viewService') }} <i class="bi bi-arrow-right"></i></span>
        </div>
      </div>
      <div class="tile-bar"></div>
    </div>
  </RouterLink>
</template>
