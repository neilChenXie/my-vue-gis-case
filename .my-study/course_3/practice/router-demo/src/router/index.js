import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import UserList from '../views/UserList.vue'
import UserDetail from '../views/UserDetail.vue'

/**
 * 第三课练习：路由配置
 *
 * 本文件演示：
 * 1. createRouter / createWebHistory 创建路由实例
 * 2. routes 路由规则数组
 * 3. children 嵌套路由
 */

const routes = [
  {
    path: '/',
    redirect: '/home'    // 根路径重定向到首页
  },
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/users',
    name: 'UserList',
    component: UserList,
    children: [
      {
        // /users/:id 动态路由参数
        path: ':id',
        name: 'UserDetail',
        component: UserDetail
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
