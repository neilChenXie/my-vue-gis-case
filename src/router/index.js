import { createRouter, createWebHistory } from 'vue-router'
import home from '../views/home.vue'
import uavPatrol from '../views/uavPatrol.vue'
import sspDistanceMonitor from '../views/sspDistanceMonitor/index.vue'
import envAndEquMonitor from '../views/envAndEquMonitor/index.vue'

const routes = [
  {
    path: '/home',
    name: 'home',
    component: home,
    redirect: '/sspDistanceMonitor',
    children: [
      {
        path: '/uavPatrol',
        name: 'uavPatrol',
        component: uavPatrol
      },
      {
        path: '/sspDistanceMonitor',
        name: 'sspDistanceMonitor',
        component: sspDistanceMonitor
      },
      {
        path: '/envAndEquMonitor',
        name: 'envAndEquMonitor',
        component: envAndEquMonitor
      }
    ]
  },
  {
    path: '/',
    redirect: '/sspDistanceMonitor'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
