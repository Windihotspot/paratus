import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import DashboardView from '@/views/dashboard/DashboardView.vue'
import Facilities from '@/views/Facilities.vue'
import Loans from '@/views/Loans.vue'
import Customers from '@/views/Customers.vue'
import ProfitLoss from '@/views/ProfitLoss.vue'
import Repayments from '@/views/Repayments.vue'
import Agents from '@/views/Agents.vue'
import Logs from '@/views/Logs.vue'
import Banks from '@/views/Banks.vue'
import CustomerApplication from '@/views/CustomerApplication.vue'
import Applications from '@/views/Applications.vue'
import UsersPage from '@/views/UsersPage.vue'

import { useAuthStore } from '@/stores/auth'
import Revenue from '@/views/Revenue.vue'
import FacilitiesBank from '@/views/FacilitiesBank.vue'
import FacilityLoans from '@/views/FacilityLoans.vue'
import ExpensesPage from '@/views/ExpensesPage.vue'
import Forbidden from '@/views/Forbidden.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // =====================
    // AUTH
    // =====================
    {
      path: '/',
      name: 'login',
      component: Login
    },

    // =====================
    // DASHBOARD
    // =====================
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: { roles: ['super_admin', 'admin'] }
    },

    // =====================
    // CORE MODULES
    // =====================
    {
      path: '/facilities',
      name: 'facilities',
      component: Facilities,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/loans',
      name: 'loans',
      component: Loans,
      meta: { roles: ['admin', 'super_admin', 'staff', 'viewer'] }
    },
    {
      path: '/customers',
      name: 'customers',
      component: Customers,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/profit-loss',
      name: 'profit-loss',
      component: ProfitLoss,
      meta: { roles: ['admin', 'super_admin'] }
    },
    {
      path: '/repayments',
      name: 'repayments',
      component: Repayments,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/agents',
      name: 'agents',
      component: Agents,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/logs',
      name: 'logs',
      component: Logs,
      meta: { roles: ['admin', 'super_admin'] }
    },
    {
      path: '/banks',
      name: 'banks',
      component: Banks,
      meta: { roles: ['admin', 'super_admin'] }
    },

    // =====================
    // APPLICATIONS
    // =====================
    {
      path: '/customer-applications',
      name: 'customer-applications',
      component: CustomerApplication,
      meta: { roles: ['admin', 'staff', 'viewer'] }
    },
    {
      path: '/applications',
      name: 'applications',
      component: Applications,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },

    // =====================
    // USERS (STRICT)
    // =====================
    {
      path: '/users',
      name: 'users',
      component: UsersPage,
      meta: { roles: ['admin', 'super_admin'] }
    },
    {
      path: '/facilities-bank',
      name: 'facilities-bank',
      component: FacilitiesBank,
      meta: { roles: ['admin', 'super_admin'] }
    },
    {
      path: '/facilities-loans',
      name: 'facilities-loans',
      component: FacilityLoans,
      meta: { roles: ['admin', 'super_admin'] }
    },
    {
      path: '/expenses',
      name: 'expenses',
      component: ExpensesPage,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/403',
      name: 'forbidden',
      component: Forbidden,
      meta: { roles: ['admin', 'super_admin', 'staff'] }
    },
    {
      path: '/approvals',
      name: 'Approvals',
      component: () => import('@/views/ApprovalRequests.vue'),
      meta: {
        roles: ['admin', 'super_admin']
      }
    },
    {
      path: '/credit-debit',
      name: 'CreditDebit',
      component: () => import('@/views/CreditDebit.vue'),
      meta: {
        roles: ['admin', 'super_admin', 'staff']
      }
    },
    {
      path: '/approval-details/:id',
      name: 'ApprovalDetails',
      component: () => import('@/views/ApprovalDetails.vue'),
      meta: {
        roles: ['admin', 'staff', 'super_admin']
      }
    }
  ]
})

// =====================
// GLOBAL GUARD
// =====================
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const role = authStore.role

  // Always allow login
  if (to.name === 'login') {
    return next()
  }

  // If not logged in → redirect to login
  if (!role) {
    return next('/')
  }

  // Role-based access control
  const allowedRoles = to.meta?.roles

  if (allowedRoles && !allowedRoles.includes(role)) {
    return next('/403')
  }

  next()
})

export default router
