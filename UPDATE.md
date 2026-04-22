# 更新说明 (Vue 2 → Vue 3 迁移)

## 迁移概述

将 `shatian-frontend` 项目从 Vue 2 + Vue CLI 重构为 Vue 3 + Vite，并保存到 `port-frontend` 目录。

## 主要技术变更

### 1. 构建工具
| 旧版 (Vue 2) | 新版 (Vue 3) |
|-------------|-------------|
| vue-cli | Vite |
| webpack | Rollup |
| `npm run serve` | `npm run dev` |
| `npm run build` | `npm run build` |

### 2. 框架依赖
| 旧版 | 新版 |
|-----|------|
| Vue 2.6.14 | Vue 3.4.31 |
| Vue Router 3.6.5 | Vue Router 4.4.0 |
| Element UI 2.15.14 | Element Plus 2.8.0 |
| vue2-leaflet 2.7.1 | leaflet 1.9.4 + @vue-leaflet/vue-leaflet 0.10.1 |

### 3. 事件总线
```javascript
// 旧版 (Vue 2) - $bus
this.$bus.on('event', callback)
this.$bus.emit('event', data)

// 新版 (Vue 3) - mitt
import mitt from 'mitt'
const bus = mitt()
bus.on('event', callback)
bus.emit('event', data)
```

### 4. 组件写法变更

#### 旧版 (Vue 2)
```javascript
export default {
  name: 'ComponentName',
  data() { return { ... } },
  methods: { ... },
  mounted() { ... }
}
```

#### 新版 (Vue 3)
```javascript
<script setup>
import { ref, onMounted } from 'vue'

const myVar = ref(initialValue)

onMounted(() => {
  // mounted logic
})

const myMethod = () => { ... }
</script>
```

### 5. 依赖注入
```javascript
// 旧版
Vue.prototype.$http = http
this.$http.get('/api/...')

// 新版
app.config.globalProperties.$http = http
const http = inject('http')
```

### 6. 生命周期
| 旧版 | 新版 |
|-----|------|
| `beforeDestroy` | `onBeforeUnmount` |
| `destroyed` | `onUnmounted` |
| 其他相同 | `onMounted`, `onUpdated` 等 |

### 7. 样式穿透
```css
/* 旧版 */
::v-deep .selector { ... }

/* 新版 */
:deep(.selector) { ... }
```

### 8. 动态组件
```html
<!-- 旧版 -->
<component :is="comp"></component>

<!-- 新版 (相同) -->
<component :is="comp"></component>
```

## 文件对应关系

| 原文件 (Vue 2) | 新文件 (Vue 3) |
|---------------|---------------|
| `src/main.js` | `src/main.js` |
| `src/App.vue` | `src/App.vue` |
| `src/router/index.js` | `src/router/index.js` |
| `src/utils/bus.js` | `src/utils/bus.js` |
| `src/views/components/map.vue` | `src/views/components/map.vue` |
| `src/views/components/headerVue.vue` | `src/views/components/headerVue.vue` |
| `src/views/components/icon-text.vue` | `src/views/components/icon-text.vue` |
| `src/views/home.vue` | `src/views/home.vue` |
| `src/views/uavPatrol.vue` | `src/views/uavPatrol.vue` |
| `src/views/sspDistanceMonitor/index.vue` | `src/views/sspDistanceMonitor/index.vue` |
| `src/views/sspDistanceMonitor/sspEchart.vue` | `src/views/sspDistanceMonitor/sspEchart.vue` |
| `src/views/sspDistanceMonitor/popOver.vue` | `src/views/sspDistanceMonitor/popOver.vue` |
| `src/views/sspDistanceMonitor/data.js` | `src/views/sspDistanceMonitor/data.js` |
| `src/views/envAndEquMonitor/index.vue` | `src/views/envAndEquMonitor/index.vue` |
| `src/views/envAndEquMonitor/eemEchart.vue` | `src/views/envAndEquMonitor/eemEchart.vue` |
| `src/views/envAndEquMonitor/waterPopOver.vue` | `src/views/envAndEquMonitor/waterPopOver.vue` |
| `src/views/envAndEquMonitor/wrjPopOver.vue` | `src/views/envAndEquMonitor/wrjPopOver.vue` |
| `src/views/envAndEquMonitor/batteryIcon.vue` | `src/views/envAndEquMonitor/batteryIcon.vue` |
| `src/views/envAndEquMonitor/data.js` | `src/views/envAndEquMonitor/data.js` |
| `vue.config.js` | `vite.config.js` |

## API 代理配置

### 旧版 (vue.config.js)
```javascript
module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8888',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  }
}
```

### 新版 (vite.config.js)
```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8888',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

## 已知差异

1. **Leaflet 旋转功能**: 原项目使用 `leaflet-rotate` 插件，新版本 Leaflet 可能需要单独配置
2. **dv-border-box-11 组件**: 原项目使用 `@jiaminghi/data-view`，新版本需使用 `vue3-data-view` 或替代方案
3. **ECharts 销毁**: 旧版使用 `echartsInstance.dispose()`，新版仍支持

## 启动命令

```bash
cd port-frontend

# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 预览
npm run preview
```
