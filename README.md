# port-frontend

智慧港口管理系统前端项目，基于 Vue 3 + Vite 构建。

## 项目结构

```
port-frontend/
├── public/
│   ├── favicon.ico
│   └── img/                    # 静态图片资源
├── src/
│   ├── App.vue                 # 根组件
│   ├── main.js                 # 应用入口
│   ├── router/
│   │   └── index.js            # 路由配置
│   ├── utils/
│   │   ├── bus.js              # 事件总线 (mitt)
│   │   └── index.js            # 工具函数
│   └── views/
│       ├── components/
│       │   ├── headerVue.vue   # 顶部导航栏
│       │   ├── icon-text.vue   # 图标文本组件
│       │   ├── leaflet.css     # Leaflet 地图样式
│       │   └── map.vue         # 地图组件 (Leaflet)
│       ├── envAndEquMonitor/
│       │   ├── batteryIcon.vue # 电池图标组件
│       │   ├── data.js         # 图表配置数据
│       │   ├── eemEchart.vue   # 环境设备监测图表
│       │   ├── index.vue       # 环境设备监测页面
│       │   ├── waterPopOver.vue# 水位监测弹窗
│       │   └── wrjPopOver.vue  # 无人机监测弹窗
│       ├── home.vue            # 首页布局
│       ├── sspDistanceMonitor/
│       │   ├── data.js         # 图表配置数据
│       │   ├── index.vue       # 钢管桩监测页面
│       │   ├── popOver.vue     # 监测点弹窗
│       │   └── sspEchart.vue   # 钢管桩监测图表
│       └── uavPatrol.vue       # 无人机巡查页面
├── index.html
├── package.json
├── vite.config.js
├── babel.config.js
└── README.md
```

## 启动命令

```bash
# 安装依赖
npm install

# 开发模式启动
npm run dev
# 或
npm run serve

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

## 主要技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Vue Router 4** - Vue.js 官方路由管理器
- **Element Plus** - Vue 3 UI 组件库
- **Leaflet** - 开源地图库
- **ECharts** - 数据可视化图表库
- **Axios** - HTTP 请求库
- **Mitt** - 轻量级事件总线

## 功能模块

1. **地图模块** - 基于 Leaflet 的港口地图展示，支持：
   - 高德瓦片底图
   - 工地平面图叠加
   - 钢管桩标记点显示
   - 区域高亮闪烁效果

2. **钢管桩位移监测** - 实时监测钢管桩位移数据，包含：
   - 监测数据表格
   - 位移趋势图表
   - 预警信息展示

3. **环境设备监测** - 环境与设备状态监控，包含：
   - 水位监测
   - 设备状态
   - 数据统计图表

4. **无人机巡查** - 无人机巡查功能（预留）

## API 代理配置

开发环境下，API 请求会被代理到 `http://127.0.0.1:8888`。

如需修改代理目标，编辑 `vite.config.js`：
```js
server: {
  proxy: {
    '/api': {
      target: 'http://your-api-server:port',
      changeOrigin: true
    }
  }
}
```
