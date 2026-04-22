# 第二课：组件化开发与 Props/Emit

## 课程目标

1. 理解 Vue 组件化思想
2. 掌握父子组件间的数据传递（Props down, Events up）
3. 理解组件生命周期钩子
4. 能够阅读和修改现有组件

---

## 一、Vue 组件化思想

### 1.1 什么是组件？

组件是可复用的 Vue 实例，每个组件都有自己的模板、逻辑和样式。

**项目中的组件示例**：

| 组件文件 | 作用 |
|---------|------|
| [src/views/components/icon-text.vue](../src/views/components/icon-text.vue) | 图标+文字的通用组合 |
| [src/views/components/headerVue.vue](../src/views/components/headerVue.vue) | 顶部导航栏 |
| [src/views/components/map.vue](../src/views/components/map.vue) | Leaflet 地图组件 |

### 1.2 组件的.vue文件结构

```vue
<template>
  <!-- 模板：HTML结构 -->
</template>

<script setup>
/* 逻辑：JavaScript代码 */
</script>

<style scoped>
/* 样式：CSS */
</style>
```

### 1.3 组件的复用性

组件的核心价值是**复用**。一个组件定义好后，可以在多个地方使用。

---

## 二、Props 父子组件数据传递

### 2.1 Props 的基本概念

Props 用于父组件向子组件传递数据，遵循**单向数据流**原则：
- 父 → 子：通过 props 传递
- 子 → 父：通过 emit 事件传递

### 2.2 Props 的定义方式

**方式一：数组语法（简单场景）**

```javascript
defineProps(['title', 'content'])
```

**方式二：对象语法（推荐，明确类型）**

```javascript
defineProps({
  title: String,
  content: String,
  count: {
    type: Number,
    default: 0
  },
  items: {
    type: Array,
    required: true
  }
})
```

### 2.3 项目中的 Props 示例

**文件**：[src/views/components/icon-text.vue](../src/views/components/icon-text.vue)

```vue
<!-- 第1-6行：模板中使用props -->
<template>
  <div class="icon-text">
    <i :class="iconClass"></i>    <!-- 变量直接使用 -->
    <span>{{ text }}</span>
  </div>
</template>

<!-- 第8-13行：script中定义props -->
<script setup>
defineProps({
  iconClass: String,    // 图标类名
  text: String           // 显示文本
})
</script>
```

**父组件使用**：[src/views/sspDistanceMonitor/sspEchart.vue](../src/views/sspDistanceMonitor/sspEchart.vue) 第18行

```vue
<IconText iconClass="el-icon-s-data" text="实时监测" />
```

### 2.4 Props 的类型

| 类型 | 说明 | 示例 |
|------|------|------|
| String | 字符串 | `title: String` |
| Number | 数字 | `count: Number` |
| Boolean | 布尔值 | `isActive: Boolean` |
| Array | 数组 | `items: Array` |
| Object | 对象 | `config: Object` |
| Function | 函数 | `onClick: Function` |

### 2.5 Props 的默认值

```javascript
defineProps({
  // 有默认值
  count: {
    type: Number,
    default: 0
  },
  // 对象/数组默认值必须用函数返回
  items: {
    type: Array,
    default: () => []
  },
  // 必填
  title: {
    type: String,
    required: true
  }
})
```

---

## 三、Emit 子父组件事件传递

### 3.1 Emit 的基本概念

子组件通过 emit 向父组件发送事件，父组件监听该事件并做出响应。

### 3.2 Emit 的定义方式

**方式一：字符串数组（简单场景）**

```javascript
const emit = defineEmits(['update', 'delete'])
emit('update', data)    // 发送事件和数据
emit('delete', id)      // 发送事件和参数
```

**方式二：对象语法（推荐，验证事件）**

```javascript
const emit = defineEmits({
  update: (data) => typeof data === 'object',
  delete: (id) => typeof id === 'number'
})
```

### 3.3 项目中的 Emit 示例

虽然本项目主要使用 mitt 事件总线，但组件间的 emit 模式也值得学习。

**子组件 ChildComponent.vue**

```vue
<script setup>
const emit = defineEmits(['itemClick', 'itemDelete'])

const handleClick = (item) => {
  emit('itemClick', item)      // 发送点击事件
}

const handleDelete = (id) => {
  emit('itemDelete', id)       // 发送删除事件
}
</script>
```

**父组件 ParentComponent.vue**

```vue
<template>
  <ChildComponent
    @itemClick="handleItemClick"
    @itemDelete="handleItemDelete"
  />
</template>

<script setup>
const handleItemClick = (item) => {
  console.log('点击了：', item)
}

const handleItemDelete = (id) => {
  console.log('删除了：', id)
}
</script>
```

---

## 四、组件生命周期钩子

### 4.1 生命周期图

```
┌─────────────────────────────────────┐
│           创建阶段                    │
├─────────────────────────────────────┤
│  setup()                            │  ← 组件初始化
│                                     │
│  onBeforeMount()                    │  ← DOM即将挂载
│  mounted()                          │  ← DOM已挂载
├─────────────────────────────────────┤
│           更新阶段                    │
├─────────────────────────────────────┤
│  onBeforeUpdate()                   │  ← 数据变化，DOM即将更新
│  updated()                          │  ← DOM已更新
├─────────────────────────────────────┤
│           卸载阶段                    │
├─────────────────────────────────────┤
│  onBeforeUnmount()                  │  ← 组件即将卸载
│  unmounted()                        │  ← 组件已卸载
└─────────────────────────────────────┘
```

### 4.2 项目中的生命周期示例

**文件**：[src/views/components/headerVue.vue](../src/views/components/headerVue.vue) 第38-46行

```javascript
import { ref, onMounted } from 'vue'

const weatherObj = ref({})

// onMounted：在组件挂载完成后调用
onMounted(() => {
  getWeather()    // 获取天气数据
})
```

**文件**：[src/views/components/map.vue](../src/views/components/map.vue) 第53-82行

```javascript
import { onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  initMap2()                    // 初始化地图
  bus.on('lastPoint', ...)      // 监听事件
})

// onBeforeUnmount：组件卸载前清理
onBeforeUnmount(() => {
  bus.off('lastPoint')          // 移除事件监听
  clearInterval(flashInterval)  // 清除定时器
  if (map) {
    map.remove()                // 清理地图实例
  }
})
```

### 4.3 常用生命周期钩子对比

| 钩子 | 时机 | 典型用途 |
|------|------|---------|
| onMounted | DOM挂载完成 | 获取DOM、初始化第三方库、发起请求 |
| onBeforeUnmount | 组件卸载前 | 清理定时器、取消订阅、解绑事件 |
| onUpdated | DOM更新完成 | 响应数据变化后的DOM操作 |
| onBeforeMount | DOM即将挂载 | 最后准备 |

---

## 五、项目中的组件详解

### 5.1 icon-text.vue 最简组件

**文件**：[src/views/components/icon-text.vue](../src/views/components/icon-text.vue)

| 行号 | 内容 | 说明 |
|------|------|------|
| 1-6 | template | 包含i标签和span的简单结构 |
| 8-13 | script setup | 定义props，组件逻辑 |
| 15-38 | style | CSS样式，背景图使用/public/img/icon-text.png |

**核心代码解析**：

```vue
<!-- 模板：使用props值 -->
<template>
  <div class="icon-text">
    <i :class="iconClass"></i>      <!-- 动态class绑定 -->
    <span>{{ text }}</span>          <!-- 文本插值 -->
  </div>
</template>

<script setup>
// defineProps 返回的props可以在模板和script中直接使用
defineProps({
  iconClass: String,    // 接收图标类名
  text: String          // 接收显示文本
})
</script>
```

### 5.2 headerVue.vue 导航栏组件

**文件**：[src/views/components/headerVue.vue](../src/views/components/headerVue.vue)

| 行号 | 内容 | 说明 |
|------|------|------|
| 1-36 | template | 导航栏HTML结构（标题、时间、天气、退出按钮） |
| 38-46 | onMounted | 组件挂载时获取天气信息 |
| 48-53 | getWeather | 调用天气API |
| 55-60 | formatDate | 日期格式化方法 |
| 62-64 | logout | 退出方法（本项目未实现） |

**核心代码解析**：

```javascript
// 第38-46行
import { ref, inject, onMounted } from 'vue'

const weatherObj = ref({})
const http = inject('http')     // 注入HTTP服务

onMounted(() => {
  getWeather()
})

// 第48-53行：API调用示例
const getWeather = () => {
  const requestData = formatDate(new Date())
  // 使用注入的http服务调用API
  http.get('/weather/getWeatherByDate', {
    params: { requestData }
  }).then((res) => {
    weatherObj.value = res.data    // 更新响应式数据
  })
}
```

### 5.3 数据流示意

```
┌─────────────────────────────────────────────────────┐
│                      home.vue                        │
│  ┌─────────────────────────────────────────────────┐ │
│  │ <headerVue />                                   │ │
│  │   父组件不传递props，headerVue自己调用API获取数据 │ │
│  └─────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─────────────────────────────────────────────────┐ │
│  │ <IconText iconClass="el-icon-s-data"            │ │
│  │            text="实时监测" />                    │ │
│  │   父组件通过props传递数据给子组件                 │ │
│  └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

---

## 六、本课涉及的文件清单

| 文件 | 行号范围 | 内容 |
|------|---------|------|
| src/views/components/icon-text.vue | 全文 | **重点**：最简单的props示例 |
| src/views/components/headerVue.vue | 全文 | **重点**：组件内部逻辑，inject使用 |
| src/views/components/map.vue | 第53-82行 | onMounted/onBeforeUnmount示例 |
| src/views/sspDistanceMonitor/sspEchart.vue | 第18行 | IconText组件使用示例 |
| src/views/home.vue | 第94-101行 | inject注入示例 |

---

## 七、课后练习

### 练习：TodoList 任务列表

创建一个任务列表应用，包含：

1. **父组件 App.vue**
   - 管理任务列表数据（数组）
   - 传递任务数据给子组件
   - 接收子组件的删除事件

2. **子组件 TodoItem.vue**
   - 接收单个任务对象作为 props
   - 点击删除按钮时 emit 删除事件
   - 显示任务名称和完成状态

3. **功能要求**
   - 初始显示 3 个预设任务
   - 点击任务可切换完成状态
   - 点击删除移除任务
   - 底部显示任务统计（总数/已完成）

**练习项目位置**：[../practice/todo-list](../practice/todo-list)

**参考技术要点**：
- `defineProps()` 定义 props（本课第二节）
- `defineEmits()` 发送事件（本课第三节）
- `onMounted()` 生命周期（本课第四节）
- `reactive()` 或 `ref()` 响应式数据

---

## 八、扩展：组件通信方式总结

| 方式 | 使用场景 | 示例 |
|------|---------|------|
| Props | 父→子传递数据 | `<Child :msg="msg" />` |
| Emit | 子→父传递事件 | `emit('update', data)` |
| v-model | 双向绑定 | `<input v-model="value" />` |
| provide/inject | 祖先→后代传递 | `provide('key', value)` |
| mitt | 任意组件通信 | `bus.emit('event', data)` |
| Pinia | 全局状态管理 | store 模式 |
