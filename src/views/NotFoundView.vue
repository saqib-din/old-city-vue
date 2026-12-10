<template>
  <section class="nf">
    <div class="container">
      <div class="big ltr">404</div>
      <h1 style="font-size:clamp(1.6rem,3vw,2.3rem);margin:12px 0">{{ $t('notFound.title') }}</h1>
      <p class="muted">{{ $t('notFound.text') }}</p>
      <div class="btn-row">
        <RouterLink to="/" class="btn btn-primary">{{ $t('notFound.home') }}</RouterLink>
        <RouterLink to="/products" class="btn btn-outline">{{ $t('notFound.materials') }}</RouterLink>
      </div>
    </div>
  </section>
</template>
