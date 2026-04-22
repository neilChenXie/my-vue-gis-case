import axios from 'axios'

/**
 * 第五课练习：Axios HTTP 封装
 *
 * 本文件演示：
 * 1. axios.create 创建实例
 * 2. 请求/响应拦截器
 */

const http = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',  // JSONPlaceholder API
  timeout: 10000
})

// 请求拦截器
http.interceptors.request.use(
  (config) => {
    console.log('[请求拦截]', config.method?.toUpperCase(), config.url)
    config.headers['Content-Type'] = 'application/json;charset=UTF-8'
    return config
  },
  (error) => {
    console.error('[请求错误]', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
http.interceptors.response.use(
  (response) => {
    console.log('[响应拦截]', response.config.url, '->', response.status)
    return response.data
  },
  (error) => {
    console.error('[响应错误]', error.message)
    return Promise.reject(error)
  }
)

export default http
