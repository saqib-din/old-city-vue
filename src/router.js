import { createRouter, createWebHistory } from 'vue-router'
import { i18n } from './i18n'
import { token } from './api'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue'), meta: { titleKey: 'meta.titles.about' } },
  { path: '/products', name: 'products', component: () => import('./views/ProductsView.vue'), meta: { titleKey: 'meta.titles.products' } },
  { path: '/products/:slug', name: 'product', component: () => import('./views/ProductDetailView.vue'), meta: { own: true } },
  { path: '/services', name: 'services', component: () => import('./views/ServicesView.vue'), meta: { titleKey: 'meta.titles.services' } },
  { path: '/services/:slug', name: 'service', component: () => import('./views/ServiceDetailView.vue'), meta: { own: true } },
  { path: '/fleet', name: 'fleet', component: () => import('./views/FleetView.vue'), meta: { titleKey: 'meta.titles.fleet' } },
  { path: '/quote', name: 'quote', component: () => import('./views/QuoteView.vue'), meta: { titleKey: 'meta.titles.quote' } },
  { path: '/license', name: 'license', component: () => import('./views/LicenseView.vue'), meta: { titleKey: 'meta.titles.license' } },
  { path: '/faq', name: 'faq', component: () => import('./views/FaqView.vue'), meta: { titleKey: 'meta.titles.faq' } },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { titleKey: 'meta.titles.contact' } },
  { path: '/privacy', name: 'privacy', component: () => import('./views/LegalView.vue'), props: { doc: 'privacy' }, meta: { titleKey: 'legal.privacy.title' } },
  { path: '/terms', name: 'terms', component: () => import('./views/LegalView.vue'), props: { doc: 'terms' }, meta: { titleKey: 'legal.terms.title' } },

  // admin (signed-in only, never indexed)
  { path: '/admin', redirect: '/admin/licenses' },
  { path: '/admin/login', name: 'admin-login', component: () => import('./views/admin/AdminLogin.vue'), meta: { titleKey: 'admin.login.title', admin: true, public: true } },
  { path: '/admin/licenses', name: 'admin-licenses', component: () => import('./views/admin/AdminLicenses.vue'), meta: { titleKey: 'admin.list.title', admin: true } },
  { path: '/admin/licenses/new', name: 'admin-license-new', component: () => import('./views/admin/AdminLicenseForm.vue'), meta: { titleKey: 'admin.form.newTitle', admin: true } },
  { path: '/admin/licenses/:id', name: 'admin-license', component: () => import('./views/admin/AdminLicenseDetail.vue'), meta: { titleKey: 'admin.detail.title', admin: true } },
  { path: '/admin/licenses/:id/edit', name: 'admin-license-edit', component: () => import('./views/admin/AdminLicenseForm.vue'), meta: { titleKey: 'admin.form.editTitle', admin: true } },
  { path: '/admin/licenses/:id/pdf', name: 'admin-license-pdf', component: () => import('./views/admin/AdminPdfEditor.vue'), meta: { titleKey: 'admin.editor.title', admin: true } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFoundView.vue'), meta: { titleKey: 'meta.titles.notfound' } }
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

/** Sets the localised document title + meta description. Detail pages pass their own page title. */
export function applyMeta(route, pageTitle) {
  const t = i18n.global.t
  const base = t('meta.siteName')
  const page = pageTitle || (route.meta.titleKey ? t(route.meta.titleKey) : '')
  document.title = page ? `${page} | ${base}` : `${base} | ${t('meta.tagline')}`
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
}

router.beforeEach((to) => {
  if (to.meta.admin && !to.meta.public && !token.value) return { name: 'admin-login', query: { next: to.fullPath } }
})

router.afterEach((to) => {
  if (!to.meta.own) applyMeta(to) // detail views set their own title
  document.querySelector('meta[name="robots"]')?.setAttribute('content', to.meta.admin ? 'noindex, nofollow' : 'index, follow')
})

export default router
