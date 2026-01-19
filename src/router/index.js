import { createRouter, createWebHistory } from 'vue-router'
import { useAdminStore } from '@/stores/admin'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { title: '管理员登录' }
    },
    {
      path: '/',
      name: 'Layout',
      component: () => import('@/views/Layout.vue'),
      meta: { requireAuth: true },
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/Dashboard.vue'),
          meta: { title: '数据概览' }
        },
        {
          path: 'users',
          name: 'Users',
          component: () => import('@/views/Users.vue'),
          meta: { title: '用户管理' }
        },
        {
          path: 'goods',
          name: 'Goods',
          component: () => import('@/views/Goods.vue'),
          meta: { title: '商品管理' }
        },
        {
          path: 'comments',
          name: 'Comments',
          component: () => import('@/views/Comments.vue'),
          meta: { title: '评论管理' }
        },
        {
          path: 'categories',
          name: 'Categories',
          component: () => import('@/views/Categories.vue'),
          meta: { title: '分类管理' }
        }
      ]
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 闲置交易平台管理端` : '闲置交易平台管理端'

  const adminStore = useAdminStore()

  if (to.meta.requireAuth) {
    if (!adminStore.isLoggedIn) {
      next({ path: '/login', query: { redirect: to.fullPath } })
      return
    }
  }

  if (to.path === '/login' && adminStore.isLoggedIn) {
    next({ path: '/' })
    return
  }

  next()
})

export default router
