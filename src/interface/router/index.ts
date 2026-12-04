import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import ClientLayout from '@/interface/layout/ClientLayout.vue'
import { i18n } from '@/interface/presentation/i18n'
import {
  appLocaleToRouteLocale,
  getPreferredRouteLocale,
  isRouteLocale,
  routeLocaleToAppLocale,
  type RouteLocale
} from '@/interface/presentation/i18n/locales'

const routes: RouteRecordRaw[] = [
  {
    path: '/:locale(es)/mi-regalo',
    name: 'r15-es',
    component: () => import('@/modules/marketing/presentation/bodies/R15RequestView.vue'),
    props: { campaignLocale: 'es' },
    meta: { public: true, localized: true, robots: 'noindex,nofollow,noarchive' }
  },
  {
    path: '/:locale(br)/meu-presente',
    name: 'r15-pt',
    component: () => import('@/modules/marketing/presentation/bodies/R15RequestView.vue'),
    props: { campaignLocale: 'pt-BR' },
    meta: { public: true, localized: true, robots: 'noindex,nofollow,noarchive' }
  },
  {
    path: '/edwin-lizarbe',
    name: 'edwin-lizarbe',
    component: () => import('@/modules/home/presentation/bodies/EdwinLizarbeView.vue'),
    meta: { public: true }
  },
  {
    path: '/:locale(es|en|br)/contact',
    name: 'contact',
    component: () => import('@/modules/home/presentation/bodies/ContactView.vue'),
    meta: { public: true, localized: true }
  },
  {
    path: '/',
    redirect: () => ({ name: 'homepage', params: { locale: getPreferredRouteLocale() } })
  },
  {
    path: '/blog',
    redirect: () => ({ name: 'blog-list', params: { locale: getPreferredRouteLocale() } })
  },
  {
    path: '/blog/:slug',
    redirect: (to) => ({
      name: 'blog-detail',
      params: {
        locale: getPreferredRouteLocale(),
        slug: to.params.slug
      }
    })
  },
  {
    path: '/pr/:pathMatch(.*)*',
    redirect: (to) => to.fullPath.replace(/^\/pr(?=\/|\?|#|$)/, '/br')
  },
  {
    path: '/:locale(es|en|br)',
    name: 'homepage',
    component: () => import('@/modules/home/presentation/bodies/HomepageView.vue'),
    meta: { public: true, localized: true }
  },
  {
    path: '/:locale(es|en|br)/blog',
    name: 'blog-list',
    component: () => import('@/modules/blog/presentation/bodies/BlogListView.vue'),
    meta: { public: true, localized: true }
  },
  {
    path: '/:locale(es|en|br)/blog/:slug',
    name: 'blog-detail',
    component: () => import('@/modules/blog/presentation/bodies/BlogDetailView.vue'),
    meta: { public: true, localized: true }
  },
  {
    path: '/:locale(es|en|br)/faq',
    name: 'faq',
    component: () => import('@/modules/home/presentation/bodies/FaqView.vue'),
    meta: { public: true, localized: true }
  },
  {
    path: '/:locale(es|en|br)/auth',
    name: 'auth',
    component: () => import('@/modules/auth/presentation/bodies/LoginView.vue'),
    meta: { public: true, localized: true, robots: 'noindex,follow' }
  },
  {
    path: '/:locale(es|en|br)/register',
    name: 'register',
    component: () => import('@/modules/user/presentation/bodies/RegisterView.vue'),
    meta: { public: true, localized: true, robots: 'noindex,follow' }
  },
  {
    // Entrada desde el asistente: guarda el chat del fragmento (#) y lo retira de la URL.
    path: '/vincular-chat',
    name: 'chat-link-start',
    component: () => import('@/modules/chatlink/presentation/bodies/ChatLinkStartView.vue'),
    meta: { public: true, robots: 'noindex,nofollow' }
  },
  {
    path: '/dashboard',
    component: ClientLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/modules/home/presentation/bodies/HomepageView.vue')
      },
      {
        path: 'home/user',
        redirect: { name: 'step', params: { stepId: '1' } }
      },
      {
        path: 'step/:stepId',
        name: 'step',
        component: () => import('@/modules/transfer/presentation/bodies/StepView.vue')
      },
      {
        path: 'accounts',
        name: 'accounts',
        component: () => import('@/modules/accounts/presentation/bodies/MyAccountsView.vue')
      },
      {
        path: 'accounts/personal',
        name: 'accounts-personal',
        component: () => import('@/modules/accounts/presentation/bodies/AccountsPersonView.vue')
      },
      {
        path: 'account-peru',
        name: 'account-peru',
        component: () => import('@/modules/accounts/presentation/bodies/BankAccountPeruView.vue')
      },
      {
        path: 'account-brasil',
        name: 'account-brasil',
        component: () => import('@/modules/accounts/presentation/bodies/BankAccountBrasilView.vue')
      },
      {
        path: 'transactions',
        name: 'transactions',
        component: () => import('@/modules/transactions/presentation/bodies/TransactionListView.vue')
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('@/modules/auth/presentation/bodies/ProfileView.vue')
      },
      {
        path: 'confirmacion',
        name: 'confirmacion',
        component: () => import('@/modules/transfer/presentation/bodies/ConfirmationView.vue')
      },
      {
        path: 'calculator',
        name: 'calculator',
        component: () => import('@/modules/calculator/presentation/bodies/CalculatorView.vue')
      },
      {
        path: 'tasas',
        name: 'tasas',
        component: () => import('@/modules/tasas/presentation/bodies/TasasView.vue')
      },
      {
        path: 'vincular-chat',
        name: 'chat-link',
        component: () => import('@/modules/chatlink/presentation/bodies/ChatLinkView.vue')
      },
      {
        path: 'comisiones',
        name: 'comisiones',
        component: () => import('@/modules/comisiones/presentation/bodies/ComisionesView.vue')
      }
    ]
  },
  // 404 con idioma en la URL (p. ej. /es/no-existe): mantiene el idioma correcto.
  {
    path: '/:locale(es|en|br)/:pathMatch(.*)*',
    name: 'not-found-localized',
    component: () => import('@/interface/presentation/bodies/NotFoundView.vue'),
    meta: { public: true }
  },
  // 404 genérico para cualquier ruta no reconocida.
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/interface/presentation/bodies/NotFoundView.vue'),
    meta: { public: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 88
      }
    }

    return { top: 0 }
  }
})

function isPublicLandingPath(path: string): boolean {
  return path === '/' || /^\/(es|en|br)\/?$/.test(path)
}

// Guard: rutas públicas (/, /auth, /register) libres; todo lo bajo /dashboard requiere auth.
router.beforeEach(async (to, _from, next) => {
  const targetLocale = isRouteLocale(to.params.locale)
    ? (to.params.locale as RouteLocale)
    : undefined

  if (to.meta.localized === true && !targetLocale && to.name) {
    next({
      name: String(to.name),
      params: {
        ...to.params,
        locale: getPreferredRouteLocale()
      },
      query: to.query,
      hash: to.hash,
      replace: true
    })
    return
  }

  if (targetLocale) {
    const appLocale = routeLocaleToAppLocale(targetLocale)
    i18n.global.locale.value = appLocale
    localStorage.setItem('locale', appLocale)
    document.documentElement.lang = appLocale === 'pt' ? 'pt-BR' : appLocale === 'en' ? 'en-US' : 'es-PE'
  }

  if (to.name === 'auth') {
    const redirect = typeof to.query.redirect === 'string' ? to.query.redirect : ''
    if (isPublicLandingPath(redirect)) {
      next({
        name: 'homepage',
        params: { locale: targetLocale ?? getPreferredRouteLocale() },
        replace: true
      })
      return
    }
  }

  const requiresAuth = to.matched.some((r) => r.meta.requiresAuth)
  const isPublic = to.meta.public === true

  if (!requiresAuth || isPublic) {
    next()
    return
  }

  try {
    const { useAuthStore } = await import('@/modules/auth/presentation/controllers/useAuthStore')
    const authStore = useAuthStore()
    const authenticated = await authStore.restoreSession()
    if (authenticated) {
      next()
      return
    }
  } catch {
    // La ruta privada nunca continúa si no se pudo restaurar una sesión válida.
  }

  next({
    name: 'auth',
    params: { locale: appLocaleToRouteLocale(i18n.global.locale.value as 'es' | 'en' | 'pt') },
    query: { redirect: to.fullPath }
  })
})

export default router

