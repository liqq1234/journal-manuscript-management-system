import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '../views/layout/Index.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/register.vue')
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('../views/home.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'center',
        name: 'Center',
        component: () => import('../views/center.vue'),
        meta: { title: '个人中心' }
      },
      // 用户管理
      {
        path: 'users',
        name: 'Users',
        component: () => import('../views/users.vue'),
        meta: { title: '管理员管理' }
      },
      {
        path: 'zuozhe',
        name: 'Zuozhe',
        component: () => import('../views/zuozhe.vue'),
        meta: { title: '作者列表' }
      },
      {
        path: 'zhuanjia',
        name: 'Zhuanjia',
        component: () => import('../views/zhuanjia.vue'),
        meta: { title: '专家列表' }
      },
      {
        path: 'bianji',
        name: 'Bianji',
        component: () => import('../views/bianji.vue'),
        meta: { title: '编辑列表' }
      },
      // 稿件管理
      {
        path: 'gaojianxinxi',
        name: 'Gaojianxinxi',
        component: () => import('../views/gaojianxinxi.vue'),
        meta: { title: '稿件信息' }
      },
      {
        path: 'gerengaojian',
        name: 'Gerengaojian',
        component: () => import('../views/gerengaojian.vue'),
        meta: { title: '个人稿件' }
      },
      {
        path: 'fenpeixinxi',
        name: 'Fenpeixinxi',
        component: () => import('../views/fenpeixinxi.vue'),
        meta: { title: '分配信息' }
      },
      // 内容管理
      {
        path: 'news',
        name: 'News',
        component: () => import('../views/news.vue'),
        meta: { title: '公告信息' }
      },
      {
        path: 'messages',
        name: 'Messages',
        component: () => import('../views/messages.vue'),
        meta: { title: '留言反馈' }
      },
      // 类别配置
      {
        path: 'leibie',
        name: 'Leibie',
        component: () => import('../views/leibie.vue'),
        meta: { title: '类别管理' }
      },
      {
        path: 'config',
        name: 'Config',
        component: () => import('../views/config.vue'),
        meta: { title: '轮播图配置' }
      },
      // 收藏与评论
      {
        path: 'storeup',
        name: 'Storeup',
        component: () => import('../views/storeup.vue'),
        meta: { title: '收藏管理' }
      },
      {
        path: 'discussgaojianxinxi',
        name: 'DiscussGaojianxinxi',
        component: () => import('../views/discussgaojianxinxi.vue'),
        meta: { title: '稿件评论' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 简单的路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  
  if (to.path !== '/login' && to.path !== '/register') {
    if (!token) {
      next('/login')
    } else if (role !== '管理员' && role !== '编辑') {
      // 如果是非工作人员（作者/专家）通过非法手段进入，清除 token 并退回前台或登录
      localStorage.clear()
      next('/login')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
