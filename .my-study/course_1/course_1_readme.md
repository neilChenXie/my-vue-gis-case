# 第一课：项目启动与Vue 3基础

## 课程目标

1. 掌握项目依赖安装与启动方法
2. 理解 Vue 3 Composition API 的核心概念
3. 理解 ref、reactive、computed、watch、onMounted 的使用

---

## 一、项目启动

### 1.1 环境确认

首先确认 Node.js 和 npm 已安装：

```bash
node -v
npm -v
```

本项目要求的 Node 版本应 >= 14，建议使用 Node 18+。

### 1.2 安装依赖

```bash
cd vue-gis
npm install
```

npm 会根据 package.json 中的 dependencies 和 devDependencies 自动安装所有依赖包。

### 1.3 启动开发服务器

```bash
npm run dev
```

终端会输出类似信息：
```
  VITE v5.3.1  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

访问 http://localhost:5173/ 即可看到项目。

### 1.4 项目构建（生产环境）

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

---

## 二、理解 package.json

**文件**：[package.json](../package.json)

```json
{
  "name": "port-frontend",           // 项目名称
  "version": "0.1.0",                // 版本号
  "private": true,                   // 私有包，不可发布npm
  "type": "module",                  // 使用ES Module
  "scripts": {                       // 脚本命令
    "dev": "vite",                   // 开发环境启动
    "serve": "vite",                 // 同dev
    "build": "vite build",           // 生产构建
    "preview": "vite preview",       // 预览构建产物
    "lint": "eslint . --fix"         // 代码检查
  },
  "dependencies": { ... },            // 生产依赖
  "devDependencies": { ... }         // 开发依赖
}
```

---

## 三、理解 main.js 入口文件

**文件**：[src/main.js](../src/main.js)

### 3.1 完整代码结构

```javascript
// 第1-9行：导入依赖
import { createApp } from 'vue'           // Vue核心
import App from './App.vue'              // 根组件
import router from './router/index.js'   // 路由实例
import ElementPlus from 'element-plus'   // UI组件库
import 'element-plus/dist/index.css'     // UI样式
import * as ElementPlusIconsVue from '@element-plus/icons-vue'  // 图标
import { install as VueSeamlessScroll } from 'vue-seamless-scroll'  // 无缝滚动
import mitt from 'mitt'                  // 事件总线
import axios from 'axios'               // HTTP客户端
```

### 3.2 创建Vue应用实例

```javascript
// 第11行
const app = createApp(App)
```

`createApp()` 是 Vue 3 新增的创建应用实例的方法，接收根组件作为参数。

### 3.3 事件总线（mitt）

```javascript
// 第13-16行
const eventBus = mitt()
app.config.globalProperties.$bus = eventBus   // 挂载到全局
app.provide('bus', eventBus)                   // provide/inject
```

mitt 是一个轻量级的事件总线，用于非父子组件间的通信。

### 3.4 Axios HTTP配置

```javascript
// 第18-23行
const http = axios.create({
  baseURL: 'http://127.0.0.1:8888',   // 基础URL
  timeout: 30000                        // 超时30秒
})
```

`axios.create()` 创建一个配置好的 axios 实例，所有请求都会使用这个配置。

### 3.5 请求拦截器

```javascript
// 第24-33行
http.interceptors.request.use(
  (config) => {
    config.headers['Content-Type'] = 'application/json;charset=UTF-8'
    return config           // 必须返回config
  },
  (error) => {
    console.log(error)
    Promise.reject(error)
  }
)
```

请求拦截器：在请求发送前统一处理，比如添加token、设置Content-Type。

### 3.6 响应拦截器

```javascript
// 第35-43行
http.interceptors.response.use(
  (response) => {
    return response.data   // 只返回data部分，简化调用
  },
  (error) => {
    console.log('err' + error)
    return Promise.reject(error)
  }
)
```

响应拦截器：统一处理响应，只返回有用的数据部分。

### 3.7 全局属性挂载

```javascript
// 第45-50行
app.config.globalProperties.$http = http      // HTTP服务
app.provide('http', http)                       // provide注入
app.config.globalProperties.$echarts = echarts // ECharts
```

### 3.8 使用插件并挂载

```javascript
// 第52-57行
app.use(ElementPlus)        // 使用ElementPlus
app.use(VueSeamlessScroll)  // 使用无缝滚动
app.use(router)             // 使用路由
app.mount('#app')            // 挂载到DOM
```

---

## 四、理解 App.vue 根组件

**文件**：[src/App.vue](../src/App.vue)

### 4.1 模板部分

```vue
<template>
  <div id="app">
    <router-view />
  </div>
</template>
```

`<router-view />` 是 Vue Router 提供的组件，用于渲染匹配到的路由组件。

### 4.2 脚本部分

```vue
<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // window.devicePixelRatio 屏幕像素比
})
</script>
```

`<script setup>` 是 Vue 3 的语法糖，允许在模板中直接使用顶层变量。

### 4.3 样式部分

```vue
<style>
html {
  width: 100%;
  height: 100%;
  min-width: 1400px;      /* 最小宽度 */
  overflow: hidden;       /* 禁止滚动 */
}
body {
  margin: 0;
  padding: 0;
  height: 100%;
}
#app {
  height: 100%;
  width: 100%;
}
</style>
```

全局样式，设置了页面最小宽度和高度。

---

## 五、Vue 3 Composition API 核心

### 5.1 setup() 函数

`setup()` 是 Composition API 的入口点，在组件实例创建之前执行。

```javascript
export default {
  setup() {
    // 这里的代码在 beforeCreate 之前执行
    const message = 'Hello Vue 3'

    // 必须返回，才能在模板中使用
    return {
      message
    }
  }
}
```

### 5.2 <script setup> 语法糖

`<script setup>` 是 `setup()` 函数的简化写法：

```vue
<script setup>
// 这里的代码等同于在 setup() 中执行
const message = 'Hello Vue 3'
</script>
```

### 5.3 ref() 响应式引用

`ref()` 用于创建响应式的基本类型数据（字符串、数字、布尔等）：

```javascript
import { ref } from 'vue'

const count = ref(0)      // 创建响应式变量
console.log(count.value)   // 访问值需要 .value
count.value++              // 修改值
```

在模板中自动解包，不需要 `.value`：

```vue
<template>
  <div>{{ count }}</div>   <!-- 直接使用 -->
</template>
```

### 5.4 reactive() 响应式对象

`reactive()` 用于创建响应式的对象或数组：

```javascript
import { reactive } from 'vue'

const state = reactive({
  name: '张三',
  age: 25,
  hobbies: ['篮球', '足球']
})

state.name = '李四'        // 直接修改
state.hobbies.push('游泳') // 数组操作
```

### 5.5 computed() 计算属性

`computed()` 创建基于响应式数据的计算属性：

```javascript
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')

const fullName = computed(() => {
  return firstName.value + lastName.value
})

console.log(fullName.value) // '张三'
```

### 5.6 watch() 监听器

`watch()` 监听响应式数据的变化：

```javascript
import { ref, watch } from 'vue'

const count = ref(0)

watch(count, (newValue, oldValue) => {
  console.log(`count 从 ${oldValue} 变成了 ${newValue}`)
})

count.value++ // 触发监听
```

### 5.7 生命周期钩子

| Vue 2 选项式 | Vue 3 Composition API |
|-------------|---------------------|
| beforeCreate | setup()（setup替代） |
| created | setup()（setup替代） |
| beforeMount | onBeforeMount |
| mounted | onMounted |
| beforeUpdate | onBeforeUpdate |
| updated | onUpdated |
| beforeUnmount | onBeforeUnmount |
| unmounted | onUnmounted |

```javascript
import { onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  console.log('组件挂载完成')
})

onBeforeUnmount(() => {
  console.log('组件即将卸载')
})
```

---

## 六、本课涉及的文件清单

| 文件 | 行号范围 | 内容 |
|------|---------|------|
| package.json | 第1-59行 | 项目配置和依赖 |
| vite.config.js | - | Vite构建配置 |
| src/main.js | 第1-57行 | **重点**：Vue应用入口、全局配置 |
| src/App.vue | 第1-31行 | 根组件结构 |

---

## 七、课后练习

完成一个 Vue 3 计数器应用，包含以下功能：

1. 数字显示（初始值0）
2. 加/减按钮
3. 输入框可自定义数值
4. 显示"当前数值的两倍"计算结果
5. 数值变化时在控制台打印新旧值

**练习项目位置**：[../practice/vue3-counter](../practice/vue3-counter)

**参考技术要点**：
- `ref()` 响应式变量（第5.3节）
- `computed()` 计算属性（第5.5节）
- `watch()` 监听器（第5.6节）
- `onMounted()` 生命周期（第5.7节）
