import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue')
  },
  {
    path: '/manuscript',
    name: 'ManuscriptList',
    component: () => import('@/views/manuscript/List.vue')
  },
  {
    path: '/manuscript/detail/:id',
    name: 'ManuscriptDetail',
    component: () => import('@/views/manuscript/Detail.vue')
  },
  {
    path: '/manuscript/add',
    name: 'ManuscriptAdd',
    component: () => import('@/views/manuscript/Add.vue')
  },
  {
    path: '/personal',
    name: 'PersonalManuscript',
    component: () => import('@/views/personal/List.vue')
  },
  {
    path: '/personal/detail/:id',
    name: 'PersonalManuscriptDetail',
    component: () => import('@/views/personal/Detail.vue')
  },
  {
    path: '/personal/edit/:id',
    name: 'PersonalManuscriptEdit',
    component: () => import('@/views/personal/Edit.vue')
  },
  {
    path: '/personal/add',
    name: 'PersonalManuscriptAdd',
    component: () => import('@/views/personal/Add.vue')
  },
  {
    path: '/category',
    name: 'CategoryList',
    component: () => import('@/views/category/List.vue')
  },
  {
    path: '/news',
    name: 'NewsList',
    component: () => import('@/views/news/List.vue')
  },
  {
    path: '/news/detail/:id',
    name: 'NewsDetail',
    component: () => import('@/views/news/Detail.vue')
  },
  {
    path: '/messages',
    name: 'MessageList',
    component: () => import('@/views/messages/List.vue')
  },
  {
    path: '/center',
    name: 'UserCenter',
    component: () => import('@/views/user/Center.vue')
  },
  {
    path: '/expert',
    name: 'ExpertList',
    component: () => import('@/views/expert/List.vue')
  },
  {
    path: '/assignment',
    name: 'AssignmentList',
    component: () => import('@/views/assignment/List.vue')
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL || '/',
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if ((to.path === '/login' || to.path === '/register' || to.path === '/') || token) {
    next()
  } else {
    next('/login')
  }
})

export default router
