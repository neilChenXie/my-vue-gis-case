# 第九课：项目整体架构与集成

## 学习目标

理解项目整体架构，掌握各模块间的协作关系，能够进行功能修改和扩展。

---

## 一、项目整体架构

### 1.1 架构层次图

```
┌─────────────────────────────────────────────────────────────────┐
│                        index.html                                │
│                    (应用入口HTML)                                 │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                          main.js                                 │
│              (全局配置：HTTP/事件总线/ECharts)                      │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │mitt 事件总线 │  │axios HTTP    │  │echarts图表   │            │
│  │$bus/$http   │  │baseURL配置   │  │全局引入      │            │
│  │provide注入  │  │拦截器配置    │  │              │            │
│  └──────────────┘  └──────────────┘  └──────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                        App.vue                                  │
│                    (根组件，router-view)                         │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     router/index.js                             │
│                (路由配置，/home子路由嵌套)                        │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                       home.vue                                  │
│                  (主布局容器，z-index层级管理)                      │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ headerVue (顶部导航栏，z-index:3, 固定60px高度)          │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ map.vue (地图层，z-index:0，Leaflet地图)                  │   │
│  │                                                       │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ imageOverlay (港区平面图，叠加在瓦片之上)          │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                       │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ markers (监测点网格，circleMarker)              │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  │                                                       │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ polygon (高亮闪烁区域)                           │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ left-wrapper (左侧菜单，z-index:3)                       │   │
│  │  ├── 钢管桩位移监测                                      │   │
│  │  ├── 无人机巡查                                        │   │
│  │  └── 环境和设备监测                                      │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ overlays (内容区，z-index:21, pointer-events控制)         │   │
│  │  └── router-view (嵌套路由渲染)                          │   │
│  │       ├── /home/sspDistanceMonitor                       │   │
│  │       ├── /home/uavPatrol                               │   │
│  │       └── /home/envAndEquMonitor                        │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 z-index层级管理

| 层级 | z-index | 组件 | 说明 |
|------|---------|------|------|
| 底层 | 0 | map.vue | 地图容器 |
| 内容层 | 21 | .overlays | 右侧内容区 |
| 菜单层 | 3 | left-wrapper | 左侧菜单 |
| 导航层 | 3 | headerVue | 顶部导航 |

**关键点**：[home.vue:153-163](src/views/home.vue#L153-L163) 中 `.overlays` 使用 `position: absolute` 和 `pointer-events: none`，而内部组件通过 `pointer-events: all` 恢复交互。

---

## 二、核心交互流程解析

### 2.1 应用启动流程

```
main.js:57 → app.mount('#app')
    │
    ▼
App.vue:1-5 → <router-view />
    │
    ▼
router/index.js → 根据URL匹配 /home
    │
    ▼
home.vue → 渲染主布局和map组件
```

**代码追踪**：
- [main.js:57](src/main.js#L57)：应用挂载
- [App.vue:1-5](src/App.vue#L1-L5)：根组件模板
- [router/index.js:8-12](../router/index.js#L8-L12)：/home路由重定向

### 2.2 地图初始化流程 (map.vue:84-147)

```
initMap2()
    │
    ├── L.map() 创建地图实例 (EPSG3857坐标系)
    │
    ├── L.tileLayer() 添加高德瓦片
    │
    ├── L.imageOverlay() 添加港区平面图
    │
    ├── addRotate() 旋转图片51度
    │
    ├── updateCircleRadius() 根据zoom调整标记大小
    │
    ├── initPonits() → pointsInit2() 创建监测点网格
    │
    ├── shineBg() 创建闪烁多边形
    │
    └── setTimeout(addFixedPoints, 2000) 延迟添加固定设备标记
```

**关键代码**：
- [map.vue:84-91](src/views/components/map.vue#L84-L91)：地图创建，EPSG3857坐标系，初始视角
- [map.vue:103-115](src/views/components/map.vue#L103-L115)：imageOverlay叠加港区平面图
- [map.vue:229-233](src/views/components/map.vue#L229-L233)：initPonits入口
- [map.vue:241-314](src/views/components/map.vue#L241-L314)：pointsInit2双层循环创建监测点

### 2.3 监测点点击流程

```
用户点击circleMarker (map.vue:295-308)
    │
    ├── bus.emit('closePopover', false) 关闭弹窗
    │
    ├── http.get('/port/getPointInfo', {pointId: '28710'})
    │
    ├── bus.emit('getPointInfo', {info: res.data, ifWarning: bool})
    │
    ▼
sspDistanceMonitor/index.vue 监听 (index.vue:47-52)
    │
    └── ifPopOver.value = true 显示弹窗
```

**代码追踪**：
- [map.vue:295-308](src/views/components/map.vue#L295-L308)：点击事件处理，发送bus.emit
- [sspDistanceMonitor/index.vue:47-52](src/views/sspDistanceMonitor/index.vue#L47-L52)：接收事件，显示弹窗

### 2.4 监测区域切换流程

```
用户选择下拉框 (sspDistanceMonitor/index.vue:66-69)
    │
    ├── bus.emit('lastPoint', value) 发送区域ID
    │
    ▼
map.vue 监听 (map.vue:56-71)
    │
    ├── 判断区域ID (83776/84579/84050)
    │
    ├── map.setView() 跳转地图位置
    │
    └── shineBg() 更新高亮区域
```

**区域ID与位置映射**：
| ID | 位置 | 坐标 |
|----|------|------|
| 83776 | latlngArr1 | [22.850418, 113.585323] |
| 84579 | latlngArr2 | [22.84832, 113.587421] |
| 84050 | latlngArr3 | [22.846338, 113.589403] |

### 2.5 数据加载流程 (sspEchart.vue:135-162)

```
onMounted → loadData()
    │
    ├── Promise.all并发调用5个API
    │   ├── /port/getHeadStatistic (统计概览)
    │   ├── /port/getMonitorInfo (监测详情列表)
    │   ├── /port/getMonthPoint (月度数据)
    │   ├── /port/getMonthPointStatistic (月度统计)
    │   └── /port/getMonitorStatistic (监测统计)
    │
    ├── 赋值给响应式变量
    │
    ├── bus.emit('closeLoading', false) 通知home.vue关闭loading
    │
    └── nextTick → 渲染4个ECharts图表
        ├── getMonitorStatistic() → #monitorStatistic
        ├── getMonthPoint() → #monthPointBox
        └── getMonthPointStatistic() → #monthPointStatistic
```

---

## 三、事件总线事件名详解

| 事件名 | 发送方 | 行号 | 接收方 | 行号 | 作用 |
|--------|--------|------|--------|------|------|
| lastPoint | sspDistanceMonitor/index.vue | 68 | map.vue | 57 | 切换监测区域 |
| getPointInfo | map.vue | 303 | sspDistanceMonitor/index.vue | 47 | 获取点位信息 |
| closePopover | map.vue | 296 | sspDistanceMonitor/index.vue | 54 | 关闭弹窗 |
| closeLoading | sspEchart.vue | 151 | home.vue | 108 | 关闭加载状态 |
| openMarket | home.vue | 118 | map.vue | 364 | 打开地图标记 |
| closeMarket | home.vue | 112 | map.vue | 366 | 清除地图标记 |

### 事件流图

```
┌─────────────────────────────────────────────────────────────────┐
│                      sspDistanceMonitor/index.vue                 │
│                                                                 │
│  下拉选择 → bus.emit('lastPoint', value)                        │
│                   │                                              │
│                   ▼                                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                        bus                               │   │
│  │                    (事件总线)                             │   │
│  └──────────────────────────────────────────────────────────┘   │
│                   │                                              │
│                   ▼                                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                      map.vue                              │   │
│  │                                                          │   │
│  │  bus.on('lastPoint') → map.setView() + shineBg()         │   │
│  │                                                          │   │
│  │  点击标记 → bus.emit('getPointInfo', {...})              │   │
│  └──────────────────────────────────────────────────────────┘   │
│                   ▲                                              │
│                   │                                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                      bus                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                   │                                              │
│                   ▼                                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                 sspDistanceMonitor/index.vue              │   │
│  │                                                          │   │
│  │  bus.on('getPointInfo') → 显示popOver弹窗                 │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 四、关键文件清单

| 文件 | 行数 | 作用 | 核心代码行 |
|------|------|------|-----------|
| [main.js](src/main.js) | 58 | 全局配置、HTTP、事件总线 | 14-16, 19-43, 45-50 |
| [App.vue](src/App.vue) | 31 | 根组件 | 1-5 |
| [router/index.js](../router/index.js) | 43 | 路由配置 | 7-35 |
| [home.vue](src/views/home.vue) | 210 | 主布局 | 1-89, 105-125 |
| [components/map.vue](src/views/components/map.vue) | 414 | 地图核心 | 84-147, 229-315 |
| [components/headerVue.vue](src/views/components/headerVue.vue) | 125 | 顶部导航 | 1-36, 38-64 |
| [components/icon-text.vue](src/views/components/icon-text.vue) | 38 | 通用图标组件 | 8-13 |
| [sspDistanceMonitor/index.vue](src/views/sspDistanceMonitor/index.vue) | 149 | 钢管桩监测容器 | 44-57, 59-69 |
| [sspDistanceMonitor/sspEchart.vue](src/views/sspDistanceMonitor/sspEchart.vue) | 414 | 钢管桩图表 | 135-162, 174-230 |
| [sspDistanceMonitor/data.js](src/views/sspDistanceMonitor/data.js) | 450 | 图表配置 | 1-439 |
| [sspDistanceMonitor/popOver.vue](src/views/sspDistanceMonitor/popOver.vue) | 80 | 弹窗组件 | - |
| [envAndEquMonitor/index.vue](src/views/envAndEquMonitor/index.vue) | 36 | 环境监测容器 | - |
| [envAndEquMonitor/eemEchart.vue](src/views/envAndEquMonitor/eemEchart.vue) | 325 | 环境监测图表 | - |
| [utils/bus.js](src/utils/bus.js) | 6 | mitt事件总线 | 3-5 |
| [utils/index.js](src/utils/index.js) | 50 | 工具函数 | - |

---

## 五、数据流详解

### 5.1 API数据流向

```
后端API (/port/*)
    │
    ▼
axios http.get() → main.js:35-43响应拦截器
    │
    ▼
response.data → 调用处
    │
    ▼
┌─────────────────────────────────┐
│        sspEchart.vue            │
│                                 │
│ headStatistic ← getHeadStatistic│
│ monitorInfo ← getMonitorInfo   │
│ monthPoint ← getMonthPoint     │
│ monthPointStatistic ← ...       │
│ monitorStatistic ← ...          │
└─────────────────────────────────┘
```

### 5.2 图表配置数据流

```
data.js (静态配置)
    │
    ▼
sspEchart.vue 复制到响应式变量
    │
    ▼
loadData() 获取API数据
    │
    ▼
修改option.series/data
    │
    ▼
echarts.init(document.getElementById('chartId'))
    │
    ▼
myChart.setOption(option)
```

---

## 六、样式系统

### 6.1 全局样式结构

```css
/* index.html */
html, body, #app { height: 100%; margin: 0; padding: 0; }

/* home.vue */
.home { height: 100%; width: 100%; min-width: 1200px; }

/* 层级控制 */
.overlays { z-index: 21; pointer-events: none; }
.left-wrapper { z-index: 3; }
.title_wrap { z-index: 3; position: fixed; }
```

### 6.2 深色主题覆盖

Element Plus组件在[home.vue:146-209](src/views/home.vue#L146-L209)和[sspDistanceMonitor/index.vue:262-413](src/views/sspDistanceMonitor/index.vue#L262-L413)中通过`:deep()`选择器覆盖默认样式，实现深色主题。

---

## 七、路由结构

```javascript
// router/index.js:7-35
routes: [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: Home,
    children: [
      { path: 'sspDistanceMonitor', name: 'sspDistanceMonitor', component: sspDistanceMonitor },
      { path: 'uavPatrol', name: 'uavPatrol', component: uavPatrol },
      { path: 'envAndEquMonitor', name: 'envAndEquMonitor', component: envAndEquMonitor }
    ]
  }
]
```

---

## 八、模块间依赖关系

```
main.js (全局配置)
    ├── mitt (事件总线)
    ├── axios (HTTP)
    └── echarts (图表)
         │
         ▼
    ┌─────────┐
    │provide/inject│
    └─────────┘
         │
         ▼
    ┌─────────────────────────────────────────────────────────┐
    │                      home.vue                           │
    │  ├── inject: bus, http                                 │
    │  ├── 监听: closeLoading, closeMarket, openMarket       │
    │  └── 调用: initPointInfo()                             │
    └─────────────────────────────────────────────────────────┘
         │
         ├──┬────────────────────────────────────────────────┐
         │  └────────────────────────────────────────────────┘
         ▼                                                   ▼
    ┌──────────────────┐                          ┌──────────────────┐
    │    map.vue       │                          │  headerVue.vue   │
    │                  │                          │                  │
    │  inject: bus,    │◄────────────────────────│  inject: bus,    │
    │         http,    │       (可选通信)         │         http    │
    │         route    │                          │                  │
    │                  │                          │  调用:           │
    │  发送: lastPoint │                          │    getWeather()  │
    │         getPointInfo                       │                  │
    │         closePopover                        └──────────────────┘
    │         openMarket
    │         closeMarket
    │                  │
    │  监听: lastPoint  │
    └──────────────────┘
         │
         ▼
    ┌─────────────────────────────────────────────────────────┐
    │           overlays (router-view)                        │
    │                                                          │
    │  ├── sspDistanceMonitor/index.vue                       │
    │  │     └── sspEchart.vue (图表)                         │
    │  │     └── popOver.vue (弹窗)                           │
    │  │                                                      │
    │  ├── uavPatrol.vue                                      │
    │  │                                                      │
    │  └── envAndEquMonitor/index.vue                         │
    │        └── eemEchart.vue (图表)                          │
    └─────────────────────────────────────────────────────────┘
```

---

## 九、功能修改示例

### 9.1 添加新的监测区域

**修改文件**：map.vue

**步骤1**：在[map.vue:25-30](src/views/components/map.vue#L25-L30)添加新区域坐标
```javascript
const latlngArr4 = [
  [newLat1, newLng1],
  [newLat2, newLng2],
  [newLat3, newLng3],
  [newLat4, newLng4]
]
```

**步骤2**：在[map.vue:57-70](src/views/components/map.vue#L57-L70)添加区域判断
```javascript
bus.on('lastPoint', (value) => {
  if (value === 83776) {
    // 区域1
  } else if (value === 84579) {
    // 区域2
  } else if (value === 84050) {
    // 区域3
  } else if (value === 新ID) {
    map.setView([newLat, newLng], 18)
    shineBg(latlngArr4)  // 使用新坐标
  }
})
```

### 9.2 添加新的API接口

**修改文件**：main.js, 具体业务组件

**步骤1**：在[main.js:19-22](src/main.js#L19-L22)修改baseURL（如需要）

**步骤2**：在业务组件中调用
```javascript
const newData = await http.get('/port/newApi', {
  params: { key: value }
})
```

### 9.3 添加新的图表类型

**修改文件**：data.js, sspEchart.vue

**步骤1**：在[data.js:1-439](src/views/sspDistanceMonitor/data.js#L1-L439)添加图表配置

**步骤2**：在[sspEchart.vue:174-230](src/views/sspDistanceMonitor/sspEchart.vue#L174-L230)添加渲染逻辑

---

## 十、课程总结

通过本课学习，你应该理解：

1. **项目整体架构**：Vue 3 + GIS 的分层设计，z-index层级控制
2. **模块协作机制**：provide/inject + mitt事件总线
3. **核心交互流程**：地图初始化、监测点点击、区域切换
4. **数据流动方向**：API → HTTP → 组件 → 图表
5. **修改扩展方法**：添加区域、API、图表的步骤

---

## 课后练习

1. **练习1**：在map.vue中添加第4个监测区域，显示在高德地图的某个位置
2. **练习2**：在home.vue中添加一个新的事件监听，响应map.vue发出的事件
3. **练习3**：分析envAndEquMonitor模块的数据流，画出类似本课的架构图