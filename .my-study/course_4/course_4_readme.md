# 第四课：provide/inject 与 mitt 事件总线

## 课程目标

1. 理解 Vue 3 provide/inject 跨层级传递
2. 掌握 mitt 事件总线的使用
3. 理解项目中事件通信的应用场景
4. 能够实现组件间的跨层级通信

---

## 一、provide/inject 跨层级传递

### 1.1 基本概念

provide/inject 用于祖先组件向后代组件传递数据，无需通过层层 props 传递。

```
祖先组件 (provide)
    │
    ├── 子组件A
    │       │
    │       └── 孙组件A (inject)    ← 可直接获取祖先数据
    │
    └── 子组件B
            │
            └── 孙组件B (inject)    ← 可直接获取祖先数据
```

### 1.2 provide 语法

**在祖先组件中**：

```javascript
import { provide, ref } from 'vue'

const message = ref('Hello')
const count = ref(0)

// 提供单个值
provide('message', message)

// 提供多个值
provide({
  message,
  count
})
```

### 1.3 inject 语法

**在后代组件中**：

```javascript
import { inject } from 'vue'

// 注入单个值
const message = inject('message')

// 注入并提供默认值
const count = inject('count', 0)

// 注入为响应式（需在祖先处也是响应式的）
const msg = inject('message')
msg.value // 可以修改响应式值
```

---

## 二、项目中的 provide/inject

### 2.1 main.js 中的全局 provide

**文件**：[src/main.js](../src/main.js)

**provide 全局注入**（第45-46行）：

```javascript
app.config.globalProperties.$http = http
app.provide('http', http)

app.config.globalProperties.$echarts = echarts
```

**为什么两种方式都使用？**

| 方式 | 语法 | 适用场景 |
|------|------|---------|
| globalProperties | `component.$http` | 模板中使用 |
| provide/inject | `inject('http')` | script setup 中使用 |

### 2.2 组件中的 inject 使用

**文件**：[src/views/components/headerVue.vue](../src/views/components/headerVue.vue) 第38-44行

```javascript
import { ref, inject, onMounted } from 'vue'

const weatherObj = ref({})
const http = inject('http')      // 注入HTTP服务

onMounted(() => {
  getWeather()
})

const getWeather = () => {
  http.get('/weather/getWeatherByDate', { params: { requestData } })
    .then((res) => {
      weatherObj.value = res.data
    })
}
```

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第41-51行

```javascript
import { inject } from 'vue'

const bus = inject('bus')
const http = inject('http')

import { useRoute } from 'vue-router'
const route = useRoute()
```

**文件**：[src/views/sspDistanceMonitor/index.vue](../src/views/sspDistanceMonitor/index.vue) 第29-35行

```javascript
const bus = inject('bus')
const http = inject('http')
```

### 2.3 provide/inject 数据流

```
main.js (provide)
    │
    ├── home.vue (inject: bus, http)
    │       │
    │       ├── sspDistanceMonitor/index.vue (inject: bus, http)
    │       │       │
    │       │       └── sspEchart.vue (inject: bus, http)
    │       │
    │       └── envAndEquMonitor/index.vue (inject: bus, http)
    │               │
    │               └── eemEchart.vue (inject: bus, http)
    │
    └── components/headerVue.vue (inject: http)
```

---

## 三、mitt 事件总线

### 3.1 为什么需要事件总线？

provide/inject 只能用于祖先→后代的单向传递。如果两个组件没有父子关系，需要事件总线进行双向通信。

### 3.2 mitt 简介

mitt 是一个轻量级（200字节）的事件总线，Vue 3 中替代了 Vue 2 的 $bus。

### 3.3 mitt API

| 方法 | 说明 |
|------|------|
| `mitt()` | 创建事件总线实例 |
| `.on(event, handler)` | 监听事件 |
| `.off(event, handler)` | 取消监听 |
| `.emit(event, data)` | 触发事件 |
| `.all` | 清空所有事件 |

### 3.4 项目中的 mitt 配置

**文件**：[src/utils/bus.js](../src/utils/bus.js) - 极简文件，仅6行

```javascript
import mitt from 'mitt'

const eventBus = mitt()

export default eventBus
```

**文件**：[src/main.js](../src/main.js) 第11-16行

```javascript
const eventBus = mitt()
app.config.globalProperties.$bus = eventBus   // 全局属性
app.provide('bus', eventBus)                   // provide方式
```

---

## 四、项目中的事件总线使用

### 4.1 发送事件

**文件**：[src/views/sspDistanceMonitor/index.vue](../src/views/sspDistanceMonitor/index.vue) 第66-69行

```javascript
const handleSelectChange = (value) => {
  console.log('value', value)
  bus.emit('lastPoint', value)    // 发送监测区域切换事件
}
```

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第296-307行

```javascript
circleMarker.on('click', (item) => {
  bus.emit('closePopover', false)   // 关闭弹窗

  ifWarning.value = item.sourceTarget.options.color !== 'aqua'

  http.get('/port/getPointInfo', {
    params: { pointId: '28710' }
  }).then((res) => {
    bus.emit('getPointInfo', {       // 发送点位信息
      info: res.data,
      ifWarning: ifWarning.value
    })
  })
})
```

### 4.2 监听事件

**文件**：[src/views/home.vue](../src/views/home.vue) 第105-125行

```javascript
onMounted(() => {
  activeIndex.value = parseInt(sessionStorage.getItem('activeIndex')) || 1

  bus.on('closeLoading', (bool) => {      // 监听关闭加载
    loading.value = false
  })

  bus.on('closeMarket', (markers) => {    // 监听清除标记
    if (markers && markers.clearLayers) {
      markers.clearLayers()
    }
  })

  bus.on('openMarket', (vm) => {          // 监听打开标记
    if (vm && vm.initFor) {
      vm.initFor()
    }
  })
})
```

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第56-71行

```javascript
bus.on('lastPoint', (value) => {
  if (value === 83776) {
    map.setView([22.850418, 113.585323], 18)
    shineBg(latlngArr1)
  } else if (value === 84579) {
    map.setView([22.84832, 113.587421], 18)
    shineBg(latlngArr2.value)
  } else if (value === 84050) {
    map.setView([22.846338, 113.589403], 18)
    shineBg(latlngArr3.value)
  } else {
    map.setView([22.851413015176588, 113.58502188514711], 18)
    shineBg(latlngArr1)
  }
})
```

### 4.3 移除事件监听

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第74-82行

```javascript
onBeforeUnmount(() => {
  bus.off('lastPoint')           // 移除监听
  if (flashInterval) {
    clearInterval(flashInterval)
  }
  if (map) {
    map.remove()
  }
})
```

---

## 五、项目事件通信流程图

### 5.1 监测点点击流程

```
用户点击地图上的监测点
        │
        ▼
map.vue:296 (circleMarker click事件)
        │
        ├── bus.emit('closePopover', false)
        │           │
        │           ▼
        │   sspDistanceMonitor/index.vue:54
        │   bus.on('closePopover') → 关闭弹窗
        │
        └── http.get('/port/getPointInfo')
                    │
                    ▼
            bus.emit('getPointInfo', {info, ifWarning})
                        │
                        ▼
                sspDistanceMonitor/index.vue:47
                bus.on('getPointInfo') → 显示详情
```

### 5.2 监测区域切换流程

```
用户选择下拉框
        │
        ▼
sspDistanceMonitor/index.vue:66-69
handleSelectChange(value)
        │
        └── bus.emit('lastPoint', value)
                    │
                    ▼
            map.vue:56-71
            bus.on('lastPoint') → 切换地图视角
```

---

## 六、事件总线事件清单

| 事件名 | 发送方 | 发送行号 | 接收方 | 接收行号 | 作用 |
|--------|--------|---------|--------|---------|------|
| lastPoint | sspDistanceMonitor/index.vue | 68 | map.vue | 56-71 | 切换监测区域 |
| getPointInfo | map.vue | 303 | sspDistanceMonitor/index.vue | 47 | 获取点位信息 |
| closePopover | map.vue | 296 | sspDistanceMonitor/index.vue | 54 | 关闭弹窗 |
| closeLoading | sspEchart.vue | 151 | home.vue | 108 | 关闭加载 |
| openMarket | home.vue | 118 | map.vue | 364 | 打开标记 |
| closeMarket | home.vue | 112 | map.vue | 366 | 清除标记 |

---

## 七、本课涉及的文件清单

| 文件 | 行号范围 | 内容 |
|------|---------|------|
| src/main.js | 第11-16行 | mitt创建，provide注入 |
| src/main.js | 第45-46行 | http/echarts全局注入 |
| src/utils/bus.js | 全文（6行） | **核心**：mitt实例导出 |
| src/views/home.vue | 第105-125行 | **重点**：bus.on监听 |
| src/views/components/map.vue | 第41-51行 | inject注入bus/http |
| src/views/components/map.vue | 第56-71行 | bus.on监听lastPoint |
| src/views/components/map.vue | 第74-82行 | bus.off移除监听 |
| src/views/components/map.vue | 第296-307行 | bus.emit发送事件 |
| src/views/components/headerVue.vue | 第38-44行 | inject使用示例 |
| src/views/sspDistanceMonitor/index.vue | 第66-69行 | bus.emit发送事件 |

---

## 八、课后练习

### 练习：事件总线实现跨组件通信

创建一个记事本应用，包含：

1. **Header.vue** - 顶部组件
   - 显示当前记事本数量
   - 监听新增/删除事件更新数量

2. **InputPanel.vue** - 输入面板
   - 输入标题和内容
   - 点击添加时通过事件总线发送

3. **NoteList.vue** - 笔记列表
   - 展示所有笔记
   - 点击删除时通过事件总线发送

4. **NoteItem.vue** - 单个笔记
   - 显示笔记内容
   - 触发删除事件

### 事件设计

| 事件名 | 发送方 | 携带数据 | 接收方 | 处理 |
|--------|--------|---------|--------|------|
| addNote | InputPanel | `{title, content}` | App | 添加到列表 |
| deleteNote | NoteItem | `noteId` | App | 从列表删除 |
| noteCountChange | App | `count` | Header | 更新显示 |

**练习项目位置**：[../practice/event-bus-demo](../practice/event-bus-demo)

**参考技术要点**：
- mitt 创建和导出（本课第三节）
- provide/inject（本课第一、二节）
- bus.on / bus.emit / bus.off（本课第四、五节）

---

## 九、扩展： mitt vs Pinia

| 特性 | mitt | Pinia |
|------|------|-------|
| 体积 | ~200字节 | 较大 |
| 状态 | 不支持 | 支持响应式状态 |
| 适用场景 | 事件通信 | 全局状态管理 |
| 学习成本 | 低 | 中 |

**项目建议**：小型项目用 mitt 足够，如需复杂状态管理可迁移到 Pinia。
