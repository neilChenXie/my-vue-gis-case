# 仪征港智慧件杂货堆场管理系统 - 学习计划

## 项目概述

本项目是一个 Vue 3 + GIS 的港口堆场管理可视化系统，主要功能包括：
- **钢管桩位移监测**：实时监测港口钢管桩的位置偏移，支持多结构段切换、图表数据展示
- **无人机巡查**：预留的无人机巡查功能模块
- **环境和设备监测**：展示水位、设备等监测数据的可视化

### 技术栈
| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 构建 | Vite 5 |
| 路由 | Vue Router 4 |
| UI组件 | Element Plus |
| 地图 | Leaflet + vue-leaflet |
| 图表 | ECharts 5 |
| HTTP | Axios |
| 事件总线 | mitt |
| 无缝滚动 | vue-seamless-scroll |

### 项目结构
```
vue-gis/
├── src/
│   ├── main.js                    # Vue应用入口、全局配置
│   ├── App.vue                    # 根组件
│   ├── router/index.js            # 路由配置
│   ├── utils/
│   │   ├── bus.js                 # mitt事件总线
│   │   └── index.js              # 工具函数（debounce、formatTime）
│   └── views/
│       ├── home.vue               # 首页主布局
│       ├── uavPatrol.vue          # 无人机巡查
│       ├── components/
│       │   ├── headerVue.vue      # 顶部导航栏
│       │   ├── icon-text.vue      # 图标+文字组件
│       │   ├── map.vue            # Leaflet地图组件
│       │   └── leaflet.css
│       ├── sspDistanceMonitor/   # 钢管桩位移监测
│       │   ├── index.vue          # 页面容器
│       │   ├── sspEchart.vue      # 图表组件
│       │   ├── popOver.vue        # 弹窗组件
│       │   └── data.js            # ECharts配置选项
│       └── envAndEquMonitor/       # 环境和设备监测
│           ├── index.vue
│           ├── eemEchart.vue
│           ├── waterPopOver.vue
│           ├── wrjPopOver.vue
│           └── data.js
├── package.json
├── vite.config.js
└── index.html
```

---

## 课程安排

### 第一课：项目启动与Vue 3基础

**学习目标**：掌握项目启动方法，理解Vue 3 Composition API基础

**涉及项目文件**：
- [package.json](package.json) - 第6-11行：npm scripts定义（dev/build/serve）
- [vite.config.js](vite.config.js) - Vite构建配置
- [index.html](index.html) - 应用入口HTML
- [src/main.js](src/main.js) - **重点文件**
  - 第1-9行：import语句（Vue/ElementPlus/mitt/axios/echarts等）
  - 第11-16行：mitt事件总线创建
  - 第18-23行：axios配置（baseURL: 'http://127.0.0.1:8888'）
  - 第45-46行：provide全局属性注入（$bus/$http）
  - 第48-50行：echarts全局属性（$echarts）
  - 第53-57行：插件使用和app挂载
- [src/App.vue](src/App.vue) - **重点文件**
  - 第1-5行：template模板（router-view）
  - 第7-13行：script setup（onMounted生命周期）
  - 第15-31行：全局样式（html/body/#app）

**核心概念**：
```javascript
// ref响应式数据
const count = ref(0)

// reactive响应式对象
const state = reactive({ name: 'test' })

// computed计算属性
const double = computed(() => count.value * 2)

// 生命周期钩子
onMounted(() => { console.log('组件挂载') })
```

**最小练习项目**：
创建一个简单的Vue 3页面，包含：计数器（ref使用）、求和计算（computed）、输入框双向绑定（v-model）

---

### 第二课：组件化开发与Props/Emit

**学习目标**：理解Vue组件化思想，掌握父子组件通信

**涉及项目文件**：
- [src/views/components/icon-text.vue](src/views/components/icon-text.vue) - **最简单的props示例**
  - 第1-6行：template（i标签+span）
  - 第8-13行：script setup（defineProps定义props）
  - 第15-38行：style样式
- [src/views/components/headerVue.vue](src/views/components/headerVue.vue) - **组件内部逻辑示例**
  - 第1-36行：template（导航栏结构）
  - 第38-46行：onMounted调用getWeather
  - 第48-53行：getWeather方法（调用http.get）
  - 第55-60行：formatDate日期格式化
  - 第62-64行：logout方法

**核心语法**：
```javascript
// 子组件定义props
const props = defineProps({
  iconClass: String,
  text: String
})

// 父组件传递props
// <IconText iconClass="el-icon-s-data" text="实时监测" />
```

**最小练习项目**：
创建父子组件：父组件传递一个数组给子组件，子组件展示列表，并实现删除功能（emit事件）

---

### 第三课：Vue Router 4 路由管理

**学习目标**：掌握Vue Router的使用，理解路由嵌套

**涉及项目文件**：
- [src/router/index.js](src/router/index.js) - **完整的路由配置**
  - 第1-6行：import页面组件
  - 第7-35行：**routes数组定义**（重点）
    - 第8-12行：home路由配置，redirect重定向
    - 第13-29行：children嵌套路由数组
      - 第15-18行：uavPatrol子路由
      - 第20-23行：sspDistanceMonitor子路由
      - 第25-28行：envAndEquMonitor子路由
  - 第37-40行：createRouter创建实例

**核心语法**：
```javascript
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 编程式导航
router.push('/home')
router.push({ path: '/home', query: { id: 1 } })

// 获取路由参数
const id = route.params.id
const id = route.query.id
```

**最小练习项目**：
搭建一个3页面的SPA：首页、关于页、用户列表页，实现导航切换

---

### 第四课：provide/inject 与 mitt 事件总线

**学习目标**：掌握跨组件通信方式

**涉及项目文件**：
- [src/main.js](src/main.js) - **provide全局注入**
  - 第11-16行：mitt事件总线创建并provide
  - 第45-46行：http和bus的provide
- [src/utils/bus.js](src/utils/bus.js) - **极简文件，仅6行**
  - 第1-3行：import mitt
  - 第3行：创建mitt实例
  - 第5行：导出默认实例
- [src/views/home.vue](src/views/home.vue) - **事件监听示例**
  - 第92-99行：inject注入bus和http
  - 第105-125行：onMounted中bus.on监听事件
    - 第108-110行：监听closeLoading事件
    - 第112-116行：监听closeMarket事件
    - 第118-122行：监听openMarket事件
  - 第134-143行：initPointInfo方法（调用http.get）
- [src/views/components/map.vue](src/views/components/map.vue) - **事件发送示例**
  - 第41-47行：inject注入bus和http
  - 第56-71行：bus.on监听lastPoint事件
  - 第296-307行：**点击标记时bus.emit发送事件**
    - 第300-302行：http.get获取点信息
    - 第303-306行：bus.emit('getPointInfo', {...})

**重要API调用说明**：
```javascript
// 发送事件
bus.emit('事件名', 数据)

// 监听事件
bus.on('事件名', (数据) => { ... })

// 移除监听
bus.off('事件名')
```

**项目中的事件总线事件名**：
| 事件名 | 发送方 | 接收方 | 作用 |
|--------|--------|--------|------|
| lastPoint | sspDistanceMonitor/index.vue:68 | map.vue:57-70 | 切换监测区域 |
| getPointInfo | map.vue:303 | sspDistanceMonitor/index.vue:47 | 获取点位信息 |
| closePopover | map.vue:296 | sspDistanceMonitor/index.vue:54 | 关闭弹窗 |
| closeLoading | sspEchart.vue:151 | home.vue:108 | 关闭加载状态 |
| openMarket | home.vue:118 | map.vue:364 | 打开地图标记 |
| closeMarket | home.vue:112 | map.vue:366 | 清除地图标记 |

**最小练习项目**：
实现：点击地图标记，在侧边栏显示详情信息（使用mitt在map.vue和页面组件间通信）

---

### 第五课：Axios HTTP请求与API调用

**学习目标**：掌握Axios封装和使用，理解API调用模式

**涉及项目文件**：
- [src/main.js](src/main.js) - **HTTP服务配置**
  - 第9行：import axios
  - 第18-23行：axios.create创建实例（baseURL: 'http://127.0.0.1:8888'）
  - 第24-33行：请求拦截器（添加Content-Type）
  - 第35-43行：响应拦截器（返回response.data）
- [src/views/home.vue](src/views/home.vue) - **API调用示例**
  - 第134-143行：initPointInfo方法
    - 第135-137行：http.get调用/getPointInfo接口
- [src/views/sspDistanceMonitor/sspEchart.vue](src/views/sspDistanceMonitor/sspEchart.vue) - **并发API调用示例**
  - 第164-166行：initApi方法（统一API调用）
  - 第135-162行：loadData方法
    - 第137-143行：Promise.all并发调用5个API
    - 第145-149行：分别赋值给响应式变量

**项目API路由**（后端接口）：
| 方法 | URL | 作用 | 对应调用位置 |
|------|-----|------|-------------|
| GET | /port/getPointInfo | 获取监测点信息 | home.vue:135, map.vue:300 |
| GET | /port/meas/areas | 获取监测区域列表 | sspDistanceMonitor/index.vue:60 |
| GET | /port/getHeadStatistic | 获取统计概览 | sspEchart.vue:138 |
| GET | /port/getMonitorInfo | 获取监测详情列表 | sspEchart.vue:139 |
| GET | /port/getMonthPoint | 获取月度数据 | sspEchart.vue:140 |
| GET | /port/getMonitorStatistic | 获取监测统计 | sspEchart.vue:142 |
| GET | /weather/getWeatherByDate | 获取天气信息 | headerVue.vue:50 |

**最小练习项目**：
封装一个axios实例，创建一个调用JSONPlaceholder API的列表页面

---

### 第六课：ECharts图表集成

**学习目标**：掌握ECharts在Vue中的使用，理解图表配置

**涉及项目文件**：
- [src/views/sspDistanceMonitor/data.js](src/views/sspDistanceMonitor/data.js) - **8种图表配置定义**
  - 第1-27行：pieOption饼图配置
  - 第29-100行：shitingOption折线图配置
  - 第102-173行：monthPointOption月度数据折线图
  - 第175-208行：shitingAnalysisOption散点图
  - 第210-279行：speedOption速度监测折线图
  - 第281-369行：monitorStatisticOption堆叠柱状图（**重点**）
  - 第371-404行：monthPointStatisticOption饼图
  - 第406-439行：monthShitingOption散点图
- [src/views/sspDistanceMonitor/sspEchart.vue](src/views/sspDistanceMonitor/sspEchart.vue) - **图表渲染与数据更新**
  - 第1-62行：template（4个图表区域）
  - 第64-78行：props定义（selectOptions）
  - 第80-86行：inject注入bus和http
  - 第94-97行：onMounted调用loadData
  - 第135-162行：loadData方法（并发请求+赋值）
  - 第174-192行：getMonitorStatistic方法（**图表数据填充**）
    - 第175-183行：循环处理数据
    - 第186-191行：echarts.init初始化图表
  - 第194-215行：getMonthPoint方法
  - 第217-230行：getMonthPointStatistic方法
- [src/views/envAndEquMonitor/data.js](src/views/envAndEquMonitor/data.js) - **环境监测图表配置**
  - 类似结构，包含水位、设备等图表配置

**核心ECharts用法**：
```javascript
import * as echarts from 'echarts'

// 初始化图表
const myChart = echarts.init(document.getElementById('chartDom'))

// 设置配置
myChart.setOption(option)

// 响应式
window.addEventListener('resize', () => myChart.resize())
```

**最小练习项目**：
创建一个页面，包含折线图和饼图，实现：标题、图例、坐标轴配置，数据动态填充

---

### 第七课：Leaflet地图集成

**学习目标**：掌握Leaflet地图使用，理解坐标系统和图层概念

**涉及项目文件**：
- [src/views/components/map.vue](src/views/components/map.vue) - **完整的地图实现（约414行）**
  - 第1-5行：template（map容器）
  - 第12-19行：**模块级全局变量**（map/layer/markers等）
  - 第22-36行：常量定义（imgUrl/latlngArr/radius等）
  - 第38-39行：ref和interval
  - 第41-51行：inject注入（bus/http/route）
  - 第53-72行：**onMounted初始化**
    - 第54行：调用initMap2()
    - 第56-71行：bus.on监听lastPoint事件
  - 第84-147行：**initMap2地图初始化**（核心）
    - 第85-91行：L.map创建地图（CRS: EPSG3857）
    - 第93-101行：L.tileLayer添加瓦片（高德地图）
    - 第103-115行：L.imageOverlay添加图像叠加层
    - 第120-140行：zoomstart/zoomend事件监听
    - 第145-147行：addFixedPoints延迟调用
  - 第149-157行：addRotate图片旋转
  - 第159-177行：updateCircleRadius根据缩放级别调整标记大小
  - 第179-208行：**addFixedPoints添加固定监测点**
    - 第180-187行：固定点数据数组
    - 第192-204行：L.circleMarker创建圆点标记
  - 第229-315行：**initPonits/pointsInit2初始化监测点网格**
    - 第235-238行：双层循环创建监测点
    - 第280-288行：创建circleMarker（红色=预警，青色=正常）
    - 第295-308行：点击标记的bus.emit逻辑
  - 第317-348行：shineBg创建闪烁多边形
  - 第350-358行：makeRectangleFlash闪烁动画
  - 第361-370行：watch监听路由变化

**核心Leaflet API**：
```javascript
import L from 'leaflet'

// 初始化地图
L.map('map', { crs: L.CRS.EPSG3857, minZoom: 14, maxZoom: 18 })

// 添加瓦片图层
L.tileLayer('http://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}', {
  subdomains: ['1', '2', '3', '4']
})

// 添加圆点标记
L.circleMarker([lat, lng], { radius: 5, color: 'red', fill: true, fillColor: 'red' })

// 添加多边形
L.polygon([[lat1,lng1], [lat2,lng2], ...], { color: '#e9820c' })

// 添加图片叠加层
L.imageOverlay(imageUrl, bounds, { opacity: 1, zIndex: 20 })
```

**最小练习项目**：
创建一个地图页面，添加标记点，点击标记弹出信息框

---

### 第八课：Element Plus组件使用

**学习目标**：掌握Element Plus常用组件

**涉及项目文件**：
- [src/main.js](src/main.js) - **Element Plus引入**
  - 第4行：import ElementPlus
  - 第5行：import 'element-plus/dist/index.css'
  - 第53行：app.use(ElementPlus)
- [src/views/sspDistanceMonitor/index.vue](src/views/sspDistanceMonitor/index.vue) - **Select下拉框**
  - 第3-17行：el-select组件template
  - 第29-74行：script setup
    - 第37-42行：ref定义（selectOptions/selectValue等）
    - 第59-64行：getAreas获取下拉选项
    - 第66-69行：handleSelectChange选中事件处理
  - 第86-94行：Select样式覆盖（深色主题）
  - 第117-147行：Element Plus下拉框样式
- [src/views/sspDistanceMonitor/sspEchart.vue](src/views/sspDistanceMonitor/sspEchart.vue) - **Table表格**
  - 第18-45行：el-table组件
    - 第28-29行：type="index"序号列
    - 第30-44行：数据列（show-overflow-tooltip悬停提示）
  - 第341-377行：Table样式（透明背景、颜色定制）
  - 第379-397行：预警状态样式类（levelOne/levelTwo等）
- [src/views/components/map.vue](src/views/components/map.vue) - **ElMessageBox弹窗**
  - 第210-227行：showPointDialog方法
    - 第212行：动态import ElementPlus
    - 第213-226行：ElMessageBox调用

**最小练习项目**：
使用Element Plus组件创建一个表单页面：包含输入框、下拉选择、表格展示

---

### 第九课：项目整体架构与集成

**学习目标**：理解项目整体架构，能够进行功能修改

**涉及项目文件**：

**架构流程图**：
```
home.vue (主容器，z-index控制层级)
├── headerVue (顶部导航栏，固定60px高度)
├── map.vue (地图层，z-index: 0，Leaflet地图)
├── left-wrapper (左侧菜单，固定定位)
│   ├── 钢管桩位移监测 (点击跳转)
│   ├── 无人机巡查 (点击跳转)
│   └── 环境和设备监测 (点击跳转)
└── overlays (内容区，绝对定位)
    └── router-view (嵌套路由渲染)
        ├── sspDistanceMonitor/
        ├── uavPatrol/
        └── envAndEquMonitor/
```

**核心交互流程解析**：

1. **应用启动流程**：
   - main.js:1-57 → 创建app，配置全局属性（bus/http/echarts），挂载插件
   - App.vue:1-5 → 渲染router-view
   - router/index.js → 根据URL匹配路由组件
   - home.vue → 渲染主布局和map组件

2. **地图初始化流程**（map.vue:84-147）：
   - initMap2() → 创建L.map → 添加tileLayer → 添加imageOverlay
   - initPonits() → pointsInit2() → 创建监测点网格
   - addFixedPoints() → 创建固定设备标记

3. **监测点点击流程**（map.vue:295-308）：
   - 点击circleMarker → 获取pointId → http.get('/port/getPointInfo')
   - → bus.emit('getPointInfo', {...}) → sspDistanceMonitor/index.vue接收

4. **监测区域切换流程**（sspDistanceMonitor/index.vue:66-69）：
   - select change → bus.emit('lastPoint', value)
   - → map.vue:57-70监听 → map.setView()跳转位置

**关键文件清单**：
| 文件 | 行数 | 作用 |
|------|------|------|
| main.js | 58行 | 全局配置、HTTP、事件总线 |
| App.vue | 31行 | 根组件 |
| router/index.js | 43行 | 路由配置 |
| home.vue | 209行 | 主布局 |
| components/map.vue | ~414行 | 地图核心 |
| components/headerVue.vue | 125行 | 顶部导航 |
| components/icon-text.vue | 38行 | 通用图标组件 |
| sspDistanceMonitor/index.vue | 148行 | 钢管桩监测容器 |
| sspDistanceMonitor/sspEchart.vue | ~414行 | 钢管桩图表 |
| sspDistanceMonitor/data.js | 450行 | 图表配置 |
| envAndEquMonitor/index.vue | 36行 | 环境监测容器 |
| envAndEquMonitor/eemEchart.vue | 325行 | 环境监测图表 |
| utils/bus.js | 6行 | mitt事件总线 |
| utils/index.js | 50行 | 工具函数 |

---

### 第十课：实战练习与扩展

**学习目标**：完成一个小功能开发，巩固所学知识

**涉及项目文件参考**：

**练习1：添加新图表**（参考sspEchart.vue和data.js）
- envAndEquMonitor/eemEchart.vue:68-113（initwater方法）
- envAndEquMonitor/data.js:1-100（图表配置结构）

**练习2：添加新监测点**（参考map.vue:179-208）
- map.vue:addFixedPoints函数
- map.vue:241-314：pointsInit2函数

**练习3：添加新API接口**（参考main.js:18-23和home.vue:135-143）
- main.js：axios配置
- home.vue：initPointInfo方法

**扩展学习方向**：
- TypeScript迁移（类型定义）
- 状态管理（Pinia替换provide/inject）
- 单元测试（Vitest）
- 性能优化（懒加载/虚拟滚动）

---

## 学习成果检验

完成学习后，你应该能够：
1. ✅ 独立启动项目并理解项目结构
2. ✅ 创建新的Vue组件并实现父子通信
3. ✅ 添加新的路由页面
4. ✅ 调用后端API并处理响应
5. ✅ 在页面中集成ECharts图表
6. ✅ 在地图上添加自定义标记
7. ✅ 使用Element Plus组件构建表单/表格
8. ✅ 修改现有功能（如添加新的监测点、修改图表配置）

---

## 附录：快速参考

### 项目启动
```bash
cd vue-gis
npm install
npm run dev
```

### 关键依赖版本
```json
{
  "vue": "^3.4.31",
  "vue-router": "^4.4.0",
  "element-plus": "^2.8.0",
  "leaflet": "^1.9.4",
  "echarts": "^5.5.1",
  "axios": "^1.7.2",
  "mitt": "^3.0.1"
}
```

### 事件总线事件名参考
| 事件名 | 发送方(行号) | 接收方(行号) | 作用 |
|--------|-------------|-------------|------|
| lastPoint | sspDistanceMonitor/index.vue:68 | map.vue:57-70 | 切换监测区域 |
| getPointInfo | map.vue:303 | sspDistanceMonitor/index.vue:47 | 获取点位信息 |
| closePopover | map.vue:296 | sspDistanceMonitor/index.vue:54 | 关闭弹窗 |
| closeLoading | sspEchart.vue:151 | home.vue:108 | 关闭加载状态 |
| openMarket | home.vue:118 | map.vue:364 | 打开地图标记 |
| closeMarket | home.vue:112 | map.vue:366 | 清除地图标记 |
