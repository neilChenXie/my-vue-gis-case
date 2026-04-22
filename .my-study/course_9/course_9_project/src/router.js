import { createRouter, createWebHistory } from 'vue-router'
import monitorIndex from './views/monitor/index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/monitor'
    },
    {
      path: '/monitor',
      component: monitorIndex
    }
  ]
})

export default router