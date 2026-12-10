<template>
  <section class="nf">
    <div class="container">
      <div class="big">404</div>
      <h1 style="font-size:clamp(1.6rem,3vw,2.3rem);margin:12px 0">Page not found</h1>
      <p class="muted">The page you are looking for doesn’t exist or has moved.</p>
      <div class="btn-row">
        <RouterLink to="/" class="btn btn-primary">Back to home</RouterLink>
        <RouterLink to="/products" class="btn btn-outline">View materials</RouterLink>
      </div>
    </div>
  </section>
</template>
