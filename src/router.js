import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue'), meta: { title: '' } },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: 'About Us' } },
  { path: '/products', name: 'products', component: () => import('./views/ProductsView.vue'), meta: { title: 'Materials' } },
  { path: '/products/:slug', name: 'product', component: () => import('./views/ProductDetailView.vue') },
  { path: '/services', name: 'services', component: () => import('./views/ServicesView.vue'), meta: { title: 'Contracting Services' } },
  { path: '/services/:slug', name: 'service', component: () => import('./views/ServiceDetailView.vue') },
  { path: '/fleet', name: 'fleet', component: () => import('./views/FleetView.vue'), meta: { title: 'Fleet & Equipment' } },
  { path: '/quote', name: 'quote', component: () => import('./views/QuoteView.vue'), meta: { title: 'Get a Quote' } },
  { path: '/license', name: 'license', component: () => import('./views/LicenseView.vue'), meta: { title: 'Trade License' } },
  { path: '/faq', name: 'faq', component: () => import('./views/FaqView.vue'), meta: { title: 'FAQ' } },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Contact Us' } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Page Not Found' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 100, behavior: 'smooth' }
    return { top: 0 }
  }
})

const base = 'Old City Sand Washing L.L.C'
router.afterEach((to) => {
  if (to.name === 'product' || to.name === 'service') return // set inside the detail views
  document.title = to.meta.title ? `${to.meta.title} | ${base}` : `${base} | Sand, Gravel & Road Base Supplier in Dubai`
})

export default router
