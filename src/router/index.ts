import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/auth/login',
    },
    {
        path: '/auth/login',
        name: 'Login',
        component: () => import('@/pages/Login/LoginPage.vue'),
        meta: { requiresGuest: true },
    },
    {
        path: '/signup',
        name: 'Signup',
        component: () => import('@/pages/Signup/SignupPage.vue'),
        meta: { requiresGuest: true },
    },
    //   {
    //     path: '/auth/forgot-password',
    //     name: 'ForgotPassword',
    //     component: () => import('@/pages/Login/ForgotPasswordPage.vue'),
    //     meta: { requiresGuest: true },
    //   },
    //   {
    //     path: '/auth/reset-password',
    //     name: 'ResetPassword',
    //     component: () => import('@/pages/Login/ResetPasswordPage.vue'),
    //     meta: { requiresGuest: true },
    //   },
    {
        path: '/dashboard',
        component: () => import('@/components/layout/DashboardLayout.vue'),
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'MainDashboard',
                component: () => import('@/pages/Dashboard/MainDashboard.vue'),
            },
            {
                path: 'tickets',
                name: 'Tickets',
                component: () => import('@/pages/Dashboard/TicketsPage.vue'),
            },
            {
                path: 'settings',
                name: 'Settings',
                component: () => import('@/pages/Dashboard/SettingsPage.vue'),
            },
        ],
    },
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

// Helper function to check authentication
function isAuthenticated(): boolean {
    const sessionData = localStorage.getItem('ticketapp_session')
    if (!sessionData) return false

    try {
        const session = JSON.parse(sessionData)
        return !!session.token
    } catch {
        return false
    }
}

// Navigation guards
router.beforeEach((to, from, next) => {
    const isAuth = isAuthenticated()

    // Redirect authenticated users away from guest pages
    if (to.meta.requiresGuest && isAuth) {
        next('/dashboard')
        return
    }

    // Redirect unauthenticated users to login
    if (to.meta.requiresAuth && !isAuth) {
        next('/auth/login')
        return
    }

    next()
})

export default router