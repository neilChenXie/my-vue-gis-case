# 第三课：Vue Router 4 路由管理

## 课程目标

1. 掌握 Vue Router 4 的基本配置
2. 理解嵌套路由的使用场景
3. 掌握编程式导航和路由参数获取
4. 能够为项目添加新的路由页面

---

## 一、Vue Router 基础

### 1.1 路由概念

路由（Router）根据 URL 路径决定显示哪个组件。在 SPA（单页应用）中，路由切换不会重新加载页面。

### 1.2 Vue Router 安装

本项目已作为依赖安装，查看 [package.json](../package.json) 第22行：

```json
"vue-router": "^4.4.0"
```

### 1.3 Vue Router 核心概念

| 概念 | 说明 |
|------|------|
| Router | 路由管理器，存储路由配置 |
| Route | 一条路由规则，path → component 的映射 |
| router-view | 路由视图，渲染匹配到的组件 |
| router-link | 路由链接，点击切换路由 |

---

## 二、路由配置文件解析

**文件**：[src/router/index.js](../src/router/index.js)

### 2.1 完整代码结构

```javascript
// 第1-6行：导入页面组件
import { createRouter, createWebHistory } from 'vue-router'
import home from '../views/home.vue'
import uavPatrol from '../views/uavPatrol.vue'
import sspDistanceMonitor from '../views/sspDistanceMonitor/index.vue'
import envAndEquMonitor from '../views/envAndEquMonitor/index.vue'
```

### 2.2 路由配置数组

**第7-35行：routes 路由规则数组**

```javascript
const routes = [
  {
    path: '/home',
    name: 'home',
    component: home,
    redirect: '/sspDistanceMonitor',    // 重定向
    children: [                          // 嵌套子路由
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
    redirect: '/sspDistanceMonitor'     // 根路径重定向
  }
]
```

### 2.3 创建路由实例

**第37-40行**

```javascript
const router = createRouter({
  history: createWebHistory(),    // 使用 HTML5 History 模式
  routes                           // 传入路由规则
})

export default router
```

---

## 三、路由模式

### 3.1 Hash 模式

```javascript
import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),   // URL 带有 #，如 http://localhost:5173/#/home
  routes
})
```

### 3.2 History 模式（本项目使用）

```javascript
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),        // URL 不带 #，如 http://localhost:5173/home
  routes
})
```

**注意**：History 模式需要服务器配置支持，否则刷新页面会404。

---

## 四、嵌套路由

### 4.1 嵌套路由概念

嵌套路由用于在一个页面组件内部再渲染子路由组件。

### 4.2 项目中的嵌套路由

**父路由**：[src/views/home.vue](../src/views/home.vue) 第1-87行

```vue
<template>
  <div class="home">
    <!-- 顶部导航 -->
    <headerVue></headerVue>

    <!-- 左侧菜单 -->
    <div class="menu">...</div>

    <!-- 路由视图：渲染子路由组件 -->
    <div class="overlays">
      <router-view></router-view>
    </div>
  </div>
</template>
```

**子路由配置**：router/index.js 第13-29行

```javascript
{
  path: '/home',
  component: home,
  redirect: '/sspDistanceMonitor',
  children: [
    { path: '/uavPatrol', component: uavPatrol },
    { path: '/sspDistanceMonitor', component: sspDistanceMonitor },
    { path: '/envAndEquMonitor', component: envAndEquMonitor }
  ]
}
```

### 4.3 路由对应关系

```
/home              → home.vue
  /home/uavPatrol           → uavPatrol.vue
  /home/sspDistanceMonitor  → sspDistanceMonitor/index.vue
  /home/envAndEquMonitor    → envAndEquMonitor/index.vue
```

---

## 五、路由跳转

### 5.1 声明式导航（router-link）

```vue
<router-link to="/home">首页</router-link>
<router-link :to="{ path: '/home', query: { id: 1 } }">带参数</router-link>
```

### 5.2 编程式导航（useRouter）

**项目中未使用，但需掌握**

```javascript
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 跳转
router.push('/home')
router.push({ path: '/home', query: { id: 1 } })
router.push({ name: 'home', params: { id: 1 } })

// 替换当前页
router.replace('/about')

// 后退
router.back()
router.forward()
```

---

## 六、获取路由信息

### 6.1 useRoute 获取当前路由

```javascript
import { useRoute } from 'vue-router'

const route = useRoute()

// route.path      → '/sspDistanceMonitor'
// route.params    → { id: '123' }（动态路由参数）
// route.query     → { name: 'test' }（查询参数）
// route.name     → 'sspDistanceMonitor'
```

### 6.2 项目中的路由使用

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第49-51行

```javascript
import { useRoute } from 'vue-router'
const route = useRoute()

// 第230-233行：根据路由名称判断显示内容
const initPonits = () => {
  if (route.name === 'sspDistanceMonitor') {
    initFor()
  }
}
```

---

## 七、路由守卫（扩展内容）

### 7.1 路由守卫类型

| 类型 | 说明 |
|------|------|
| beforeEach | 每次路由切换前 |
| beforeResolve | 路由确认前 |
| afterEach | 路由切换后 |

### 7.2 示例

```javascript
router.beforeEach((to, from, next) => {
  // to: 目标路由
  // from: 来源路由
  // next: 确认导航
  if (to.meta.requiresAuth) {
    // 检查是否登录
    next('/login')
  } else {
    next()
  }
})
```

---

## 八、本课涉及的文件清单

| 文件 | 行号范围 | 内容 |
|------|---------|------|
| src/router/index.js | 全文（42行） | **核心**：完整路由配置 |
| src/views/home.vue | 第1-8行 | 模板中的 router-view |
| src/views/components/map.vue | 第49-51行 | useRoute 使用 |
| src/views/components/map.vue | 第230-233行 | 根据路由名称判断逻辑 |

---

## 九、课后练习

### 练习：多页面导航系统

创建一个包含3个页面的应用：

1. **首页** (`Home.vue`)
   - 欢迎信息和导航链接

2. **用户列表页** (`UserList.vue`)
   - 展示用户列表数据
   - 点击用户跳转详情

3. **用户详情页** (`UserDetail.vue`)
   - 显示用户详细信息
   - 获取 URL 参数（用户ID）

### 功能要求

- 使用嵌套路由结构
- 实现编程式导航
- 正确获取和显示路由参数
- 初始数据为硬编码的用户数组

**练习项目位置**：[../practice/router-demo](../practice/router-demo)

**参考技术要点**：
- createRouter / createWebHistory（本课第一节）
- routes 数组配置（本课第二节）
- children 嵌套路由（本课第四节）
- useRouter / useRoute（本课第五、六节）

---

## 十、扩展：项目路由结构图

```
应用启动
    │
    ▼
/ (根路径) → redirect: /sspDistanceMonitor
    │
    ▼
/sspDistanceMonitor (默认显示)
    │
    ├── /home/uavPatrol      → uavPatrol.vue
    ├── /home/sspDistanceMonitor → sspDistanceMonitor/index.vue
    └── /home/envAndEquMonitor   → envAndEquMonitor/index.vue
```
