import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { install as VueSeamlessScroll } from 'vue-seamless-scroll'
import mitt from 'mitt'
import axios from 'axios'

const app = createApp(App)

// Event bus using mitt (Vue 3 replacement for $bus)
const eventBus = mitt()
app.config.globalProperties.$bus = eventBus
app.provide('bus', eventBus)

// HTTP service using axios
const http = axios.create({
  baseURL: 'http://127.0.0.1:8888',
  timeout: 30000
})

http.interceptors.request.use(
  (config) => {
    config.headers['Content-Type'] = 'application/json;charset=UTF-8'
    return config
  },
  (error) => {
    console.log(error)
    Promise.reject(error)
  }
)

http.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.log('err' + error)
    return Promise.reject(error)
  }
)

app.config.globalProperties.$http = http
app.provide('http', http)

// echarts
import * as echarts from 'echarts'
app.config.globalProperties.$echarts = echarts

// Use plugins
app.use(ElementPlus)
app.use(VueSeamlessScroll)

app.use(router)
app.mount('#app')
