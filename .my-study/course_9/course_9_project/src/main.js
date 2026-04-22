import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import mitt from 'mitt'

const app = createApp(App)

// Event bus using mitt
const eventBus = mitt()
app.config.globalProperties.$bus = eventBus
app.provide('bus', eventBus)

// Simple HTTP mock service
const http = {
  get: (url, config) => {
    console.log(`HTTP GET: ${url}`, config)
    return Promise.resolve({
      data: {
        pointName: '监测点A',
        pointType: '钢管桩',
        status: '正常',
        monitorNumber: 12.5,
        normalNumber: 15.0,
        monitorTime: '2024-01-15 10:30:00'
      }
    })
  }
}
app.config.globalProperties.$http = http
app.provide('http', http)

app.use(router)
app.mount('#app')