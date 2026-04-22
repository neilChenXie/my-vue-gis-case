# 第五课：Axios HTTP 请求与 API 调用

## 课程目标

1. 掌握 Axios 实例配置和拦截器
2. 理解项目中 API 调用的模式
3. 掌握并发请求（Promise.all）的使用
4. 能够对接真实后端接口

---

## 一、Axios 基础

### 1.1 Axios 简介

Axios 是一个基于 Promise 的 HTTP 客户端，用于浏览器和 Node.js。本项目用于调用后端 API。

### 1.2 安装

本项目已作为依赖，查看 [package.json](../package.json) 第16行：

```json
"axios": "^1.7.2"
```

---

## 二、项目中的 Axios 配置

### 2.1 创建 Axios 实例

**文件**：[src/main.js](../src/main.js) 第18-23行

```javascript
const http = axios.create({
  baseURL: 'http://127.0.0.1:8888',   // 基础URL
  timeout: 30000                        // 超时30秒
})
```

### 2.2 请求拦截器

**文件**：[src/main.js](../src/main.js) 第24-33行

```javascript
http.interceptors.request.use(
  (config) => {
    // 在请求发送前执行
    config.headers['Content-Type'] = 'application/json;charset=UTF-8'
    return config        // 必须返回 config
  },
  (error) => {
    console.log(error)
    Promise.reject(error)
  }
)
```

**拦截器作用**：
- 添加统一的请求头（如 Content-Type、Authorization）
- 请求参数预处理
- 显示加载状态

### 2.3 响应拦截器

**文件**：[src/main.js](../src/main.js) 第35-43行

```javascript
http.interceptors.response.use(
  (response) => {
    // 响应成功时执行
    return response.data    // 只返回 data 部分
  },
  (error) => {
    console.log('err' + error)
    return Promise.reject(error)
  }
)
```

**拦截器作用**：
- 只返回需要的数据，简化调用
- 统一错误处理
- 登录过期跳转等

---

## 三、项目中的 API 调用

### 3.1 基本 GET 请求

**文件**：[src/views/components/headerVue.vue](../src/views/components/headerVue.vue) 第48-53行

```javascript
const getWeather = () => {
  const requestData = formatDate(new Date())
  http.get('/weather/getWeatherByDate', {
    params: { requestData }      // params 用于 GET 参数
  }).then((res) => {
    weatherObj.value = res.data
  })
}
```

### 3.2 带参数的 GET 请求

**文件**：[src/views/home.vue](../src/views/home.vue) 第134-143行

```javascript
const initPointInfo = () => {
  http.get('/port/getPointInfo', {
    params: { pointId: '28710' }   // 参数通过 params 传递
  }).then((res) => {
    bus.emit('getPointInfo', {
      info: res.data,
      ifWarning: true
    })
  })
}
```

**对应接口**：

| 方法 | URL | 参数 |
|------|-----|------|
| GET | /port/getPointInfo | pointId |

---

## 四、并发请求 Promise.all

### 4.1 为什么需要并发请求？

减少请求等待时间，一次性发送多个请求并行处理。

### 4.2 项目中的并发请求

**文件**：[src/views/sspDistanceMonitor/sspEchart.vue](../src/views/sspDistanceMonitor/sspEchart.vue) 第135-162行

```javascript
const loadData = async () => {
  try {
    // 一次性发送5个请求并行处理
    const [response1, response2, response3, response4, response5] = await Promise.all([
      initApi('getHeadStatistic'),     // 第138行
      initApi('getMonitorInfo'),       // 第139行
      initApi('getMonthPoint'),        // 第140行
      initApi('getMonthPointStatistic'), // 第141行
      initApi('getMonitorStatistic')   // 第142行
    ])

    // 分别赋值给响应式变量
    headStatistic.value = response1.data || {}
    monitorInfo.value = response2.data || []
    monthPoint.value = response3.data || []
    monthPointStatistic.value = response4.data || {}
    monitorStatistic.value = response5.data || []

    bus.emit('closeLoading', false)
  } catch (error) {
    console.error(error)
  }
}
```

### 4.3 统一 API 调用方法

**第164-166行**

```javascript
const initApi = (api) => {
  return http.get('/port/' + api)
}
```

通过拼接方式调用不同的 API 接口。

---

## 五、项目 API 路由总览

### 5.1 API 接口列表

| 方法 | URL | 作用 | 调用位置 |
|------|-----|------|---------|
| GET | /port/getPointInfo | 获取监测点信息 | home.vue:135, map.vue:300 |
| GET | /port/meas/areas | 获取监测区域列表 | sspDistanceMonitor/index.vue:60 |
| GET | /port/getHeadStatistic | 获取统计概览 | sspEchart.vue:138 |
| GET | /port/getMonitorInfo | 获取监测详情列表 | sspEchart.vue:139 |
| GET | /port/getMonthPoint | 获取月度数据 | sspEchart.vue:140 |
| GET | /port/getMonitorStatistic | 获取监测统计 | sspEchart.vue:142 |
| GET | /weather/getWeatherByDate | 获取天气信息 | headerVue.vue:50 |

### 5.2 接口响应格式

```javascript
// 成功响应
{
  "code": 200,
  "data": { ... },      // 实际数据
  "message": "success"
}

// 响应拦截器已处理，直接返回 response.data
// 即只返回 data 部分
```

---

## 六、Axios 常用配置

### 6.1 请求配置项

| 配置 | 说明 | 示例 |
|------|------|------|
| method | 请求方法 | 'GET', 'POST', 'PUT', 'DELETE' |
| url | 请求URL | '/api/user' |
| baseURL | 基础URL | 'http://127.0.0.1:8888' |
| params | URL参数（GET） | `{ id: 1 }` |
| data | 请求体（POST/PUT） | `{ name: 'test' }` |
| headers | 请求头 | `{ 'Content-Type': 'application/json' }` |
| timeout | 超时时间 | 30000 |

### 6.2 其他请求方式

```javascript
// POST 请求
http.post('/api/user', { name: '张三' })

// PUT 请求
http.put('/api/user/1', { name: '李四' })

// DELETE 请求
http.delete('/api/user/1')
```

---

## 七、错误处理

### 7.1 基本的 try-catch

```javascript
try {
  const res = await http.get('/api/data')
  console.log(res)
} catch (error) {
  console.error('请求失败：', error)
}
```

### 7.2 项目中的错误处理

**sspEchart.vue** 第151-154行

```javascript
} catch (error) {
  console.error(error)
}
```

### 7.3 错误类型判断

```javascript
catch (error) {
  if (error.response) {
    // 服务器返回错误状态码
    console.log(error.response.status)
    console.log(error.response.data)
  } else if (error.request) {
    // 请求已发送但无响应
    console.log('网络错误')
  } else {
    // 请求配置出错
    console.log('请求错误：', error.message)
  }
}
```

---

## 八、本课涉及的文件清单

| 文件 | 行号范围 | 内容 |
|------|---------|------|
| src/main.js | 第9行 | import axios |
| src/main.js | 第18-23行 | axios.create配置 |
| src/main.js | 第24-33行 | 请求拦截器 |
| src/main.js | 第35-43行 | 响应拦截器 |
| src/views/components/headerVue.vue | 第48-53行 | GET请求示例 |
| src/views/home.vue | 第134-143行 | 带参数GET请求 |
| src/views/sspDistanceMonitor/sspEchart.vue | 第135-162行 | Promise.all并发请求 |
| src/views/sspDistanceMonitor/sspEchart.vue | 第164-166行 | 统一API调用方法 |

---

## 九、课后练习

### 练习：用户管理 API 调用

创建一个用户管理页面，包含：

1. **用户列表展示**
   - 调用 JSONPlaceholder API 获取用户列表
   - URL: `https://jsonplaceholder.typicode.com/users`

2. **单个用户详情**
   - 点击用户获取详情
   - URL: `https://jsonplaceholder.typicode.com/users/{id}`

3. **搜索用户**
   - 输入用户名搜索
   - 过滤本地数据实现

### 技术要求

1. 使用 axios 实例封装（参考项目）
2. 展示加载状态
3. 错误处理
4. 并发请求优化

**练习项目位置**：[../practice/api-demo](../practice/api-demo)

**参考技术要点**：
- axios.create 配置（本课第二节）
- 请求/响应拦截器（本课第二节）
- GET 请求调用（本课第三节）
- Promise.all 并发（本课第四节）

---

## 十、扩展：RESTful API 设计

### 10.1 RESTful 规范

| 方法 | URL | 操作 |
|------|-----|------|
| GET | /users | 获取用户列表 |
| GET | /users/:id | 获取单个用户 |
| POST | /users | 创建用户 |
| PUT | /users/:id | 更新用户 |
| DELETE | /users/:id | 删除用户 |

### 10.2 项目接口分析

本项目接口遵循 RESTful 规范：

```
GET  /port/getPointInfo      → 获取单个监测点
GET  /port/meas/areas        → 获取监测区域列表
GET  /port/getHeadStatistic  → 获取统计（名词短语，非RESTful）
```

注意：`getHeadStatistic` 等接口采用动词命名，是另一种常见风格。
