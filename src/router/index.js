// 导入Vue Router相关功能
import { createRouter, createWebHistory } from 'vue-router'
// 导入页面组件
import Layout from '../views/Layout.vue'
import Login from '../views/Login.vue'

// 定义路由配置数组
const routes = [
  // 登录页面路由
  {
    path: '/login',
    component: Login
  },
  // 主布局路由，包含所有受保护的页面
  {
    path: '/',
    component: Layout,
    // 默认重定向到仪表板页面
    redirect: '/dashboard',
    // 子路由 - 在Layout组件内部渲染的页面
    children: [
      // 仪表板页面
      {
        path: 'dashboard',
        component: () => import('../views/DashboardEnhanced.vue')
      },
      // 用户管理页面
      {
        path: 'users',
        component: () => import('../views/UserList.vue')
      },
      // 评论管理页面
      {
        path: 'comments',
        component: () => import('../views/CommentList.vue')
      },
      // 活动列表页面
      {
        path: 'activities',
        component: () => import('../views/ActivityList.vue')
      },
      // 创建活动页面
      {
        path: 'activities/create',
        component: () => import('../views/ActivityForm.vue')
      },
      // 编辑活动页面（动态路由参数:id）
      {
        path: 'activities/edit/:id',
        component: () => import('../views/ActivityForm.vue')
      },
      // 活动审核页面
      {
        path: 'audit',
        component: () => import('../views/ActivityAudit.vue')
      },
      // 统计页面
      {
        path: 'statistics',
        component: () => import('../views/Statistics.vue')
      },
      // 标签管理页面
      {
        path: 'tags',
        component: () => import('../views/TagManagement.vue')
      },
      // 系统日志页面
      {
        path: 'logs',
        component: () => import('../views/SystemLogs.vue')
      },
      // 反馈管理页面
      {
        path: 'feedback',
        component: () => import('../views/FeedbackManagement.vue')
      },
      // 签到管理页面
      {
        path: 'checkin',
        component: () => import('../views/CheckInManagement.vue')
      }
    ]
  }
]

// 创建路由器实例
const router = createRouter({
  // 使用HTML5 History模式
  history: createWebHistory(),
  routes
})

// 添加全局前置守卫，实现路由权限控制
router.beforeEach((to, from, next) => {
  // 从本地存储获取认证令牌
  const token = localStorage.getItem('token')
  // 如果访问的不是登录页面且没有令牌，则重定向到登录页面
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    // 否则允许导航
    next()
  }
})

// 导出路由器实例
export default router
