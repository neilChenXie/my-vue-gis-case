# 第七课：Leaflet地图集成

## 学习目标

- 掌握Leaflet地图的初始化和基本配置
- 理解坐标参考系统（CRS）和瓦片图层
- 学会添加各种地图标记（circleMarker、polygon、imageOverlay）
- 理解Leaflet事件系统（click、zoomstart、zoomend）
- 掌握地图与Vue Router、事件总线的集成

---

## 涉及项目文件

| 文件 | 行号 | 作用 |
|------|------|------|
| [map.vue](src/views/components/map.vue) | 1-414 | 完整的Leaflet地图实现 |

### map.vue 核心代码解析

#### 1. 模块级全局变量（第12-19行）
```javascript
let map = null           // 地图实例
let layer = null         // 瓦片图层
let circleMarker = null  // 圆点标记
let markers = null       // 监测点标记组
let imageLayer = null    // 图像叠加层
let polygon = null       // 多边形
let fixedMarkers = null  // 固定设备标记
```
**作用**：这些变量在组件生命周期内保持持久，用于操作地图对象。

#### 2. 图像与坐标数据（第21-36行）
```javascript
const imgUrl = '/img/hangpai1.jpg'  // 堆场平面图

const latlngArr1 = [  // 高亮区域1的4个顶点坐标
  [22.853376, 113.582963],
  [22.852963, 113.583334],
  [22.852711, 113.581985],
  [22.852298, 113.582356]
]

const latlngArr2 = ref([])  // 高亮区域2顶点（动态填充）
const latlngArr3 = ref([])  // 高亮区域3顶点（动态填充）
```
**作用**：存储高德地图图像叠加层的URL和三个监测区域的边界坐标。

#### 3. 地图初始化 initMap2()（第84-147行）
```javascript
const initMap2 = () => {
  // 1. 创建地图实例
  map = L.map('map', {
    crs: L.CRS.EPSG3857,        // Web墨卡托投影（与高德地图一致）
    minZoom: 14,                // 最小缩放级别
    maxZoom: 18,               // 最大缩放级别
    bearing: -1,               // 地图旋转角度
    rotate: true               // 允许旋转
  }).setView([32.24110171579493, 119.21755124936298], 16)  // 初始中心点和缩放

  // 2. 添加瓦片图层（高德地图）
  layer = L.tileLayer(
    'http://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
    {
      subdomains: ['1', '2', '3', '4'],  // 高德地图CDN子域名
      minZoom: 1,
      maxZoom: 18
    }
  )
  map.addLayer(layer)

  // 3. 添加图像叠加层（堆场平面图）
  const imageBounds = [
    [22.853893522621053, 113.58657799224854],
    [22.859546496988336, 113.58902421188356],
    [22.859341309454086, 113.60271456909181],
    [22.849144074848288, 113.59035458755493]
  ]
  imageLayer = L.imageOverlay(imgUrl, imageBounds, {
    opacity: 1,
    zIndex: 20,
    className: 'imageLayer'
  }).addTo(map)

  // 4. 监听缩放事件
  map.on('zoomstart', () => { imageLayer.setOpacity(0) })
  map.on('zoomend', () => {
    // 重新初始化监测点
    if (markers) { markers.clearLayers() }
    updateCircleRadius()
    setTimeout(() => { initPonits() }, 0)
  })

  // 5. 延迟添加固定设备点
  setTimeout(() => { addFixedPoints() }, 2000)
}
```

#### 4. 添加固定监测点 addFixedPoints()（第179-208行）
```javascript
const addFixedPoints = () => {
  const fixedPoints = [
    { lat: 32.241450772678675, lng: 119.21237698675084, name: '装载机', ... },
    { lat: 32.241461554657064, lng: 119.21287617613213, name: '挖掘机', ... },
    // ...更多设备
  ]

  fixedMarkers = L.layerGroup()  // 创建图层组

  fixedPoints.forEach((point) => {
    const circle = L.circleMarker([point.lat, point.lng], {
      radius: radius.value,
      color: '#e9820c',
      fill: true,
      fillColor: '#e9820c',
      weight: 1
    })

    circle.on('click', () => {
      showPointDialog(point)  // 点击弹出信息框
    })

    circle.addTo(fixedMarkers)
  })

  fixedMarkers.addTo(map)
}
```

#### 5. 初始化监测点网格 pointsInit2()（第241-315行）
```javascript
const pointsInit2 = (initLAT, initLNG, i) => {
  markers = L.layerGroup()

  // 双层循环创建监测点网格
  for (let j = 1; j < 8; j++) {
    for (let z = 1; z < 9; z++) {
      // 计算每个监测点的坐标
      initLAT = parseFloat((initLAT - 0.0000591).toFixed(6))
      initLNG = parseFloat((initLNG + 0.0000531).toFixed(6))

      // 判断是否为预警点（j===2 && z===5）
      const isWarning = j === 2 && z === 5

      circleMarker = L.circleMarker(
        [initLAT, initLNG],
        {
          radius: radius.value,
          color: isWarning ? 'red' : 'aqua',  // 红色=预警，青色=正常
          fill: true,
          fillColor: isWarning ? 'red' : 'aqua'
        }
      )

      // 点击事件：发送getPointInfo事件
      circleMarker.on('click', (item) => {
        bus.emit('closePopover', false)
        ifWarning.value = item.sourceTarget.options.color !== 'aqua'

        http.get('/port/getPointInfo', {
          params: { pointId: '28710' }
        }).then((res) => {
          bus.emit('getPointInfo', { info: res.data, ifWarning: ifWarning.value })
        })
      })

      circleMarker.addTo(markers)
    }
  }

  map.addLayer(markers)
}
```

#### 6. 创建闪烁多边形 shineBg()（第317-348行）
```javascript
const shineBg = (latlngArr) => {
  if (polygon) {
    map.removeLayer(polygon)
  }

  // 根据传入的4个顶点创建多边形
  polygon = L.polygon(
    [
      [lat1, lng1],
      [lat2, lng2],
      [lat3, lng3],
      [lat4, lng4]
    ],
    { color: '#e9820c', weight: 1, opacity: 1, className: 'polygon' }
  ).addTo(map)
  polygon.bringToBack()

  makeRectangleFlash(polygon, 500)  // 500ms闪烁间隔
}

const makeRectangleFlash = (layer, interval) => {
  flashInterval = setInterval(() => {
    const newOpacity = layer.options.opacity === 1 ? 0 : 1
    layer.setStyle({ opacity: newOpacity })
  }, interval)
}
```

---

## 核心Leaflet API

### 1. 地图初始化
```javascript
import L from 'leaflet'

// 创建地图容器
L.map('mapId', {
  crs: L.CRS.EPSG3857,    // Web墨卡托投影（默认）
  minZoom: 14,
  maxZoom: 18,
  center: [lat, lng],      // 初始中心
  zoom: 16                 // 初始缩放级别
})
```

### 2. 瓦片图层
```javascript
L.tileLayer('URL模板', {
  subdomains: ['1', '2', '3', '4'],  // CDN子域名
  minZoom: 1,
  maxZoom: 18,
  attribution: '© 高德地图'           // 版权信息
}).addTo(map)
```

### 3. 标记类型

#### CircleMarker（圆点标记）
```javascript
L.circleMarker([lat, lng], {
  radius: 5,              // 半径（像素）
  color: 'red',           // 边框颜色
  fill: true,             // 是否填充
  fillColor: 'red',      // 填充颜色
  fillOpacity: 0.8,      // 填充透明度
  weight: 1              // 边框宽度
})
```

#### Polygon（多边形）
```javascript
L.polygon([
  [lat1, lng1],
  [lat2, lng2],
  [lat3, lng3]
], {
  color: '#e9820c',      // 边框颜色
  weight: 2,             // 边框宽度
  opacity: 0.8,          // 透明度
  fillColor: '#e9820c',  // 填充颜色
  fillOpacity: 0.4       // 填充透明度
})
```

#### ImageOverlay（图像叠加层）
```javascript
L.imageOverlay('图片URL', [
  [southWestLat, southWestLng],  // 左下角
  [northEastLat, northEastLng]   // 右上角
], {
  opacity: 1,
  zIndex: 20
})
```

### 4. LayerGroup（图层组）
```javascript
const group = L.layerGroup()

point1.addTo(group)
point2.addTo(group)

group.addTo(map)
group.clearLayers()  // 清除所有图层
map.removeLayer(group)  // 从地图移除
```

### 5. 事件监听
```javascript
// 单击事件
marker.on('click', (e) => {
  console.log('点击位置:', e.latlng)
})

// 缩放事件
map.on('zoomstart', () => { /* 开始缩放 */ })
map.on('zoomend', () => { /* 缩放结束 */ })

// 拖拽事件
map.on('drag', (e) => { /* 地图拖拽中 */ })
```

### 6. 地图控制
```javascript
// 设置视图
map.setView([lat, lng], zoom)

// 获取当前缩放级别
const zoom = map.getZoom()

// 获取当前中心点
const center = map.getCenter()

// 移除地图
map.remove()
```

---

## 项目中的集成模式

### 1. 与Vue Router集成（第362-370行）
```javascript
watch(() => route.path, (to) => {
  if (to === '/sspDistanceMonitor') {
    bus.emit('openMarket', { initFor: initFor })
  } else {
    if (markers) {
      bus.emit('closeMarket', markers)
    }
  }
})
```

### 2. 与事件总线集成（第56-71行）
```javascript
bus.on('lastPoint', (value) => {
  if (value === 83776) {
    map.setView([22.850418, 113.585323], 18)
    shineBg(latlngArr1)
  }
  // ...其他区域处理
})
```

---

## 坐标系说明

### EPSG:3857（Web墨卡托投影）
- Leaflet默认使用的坐标系统
- 与高德地图、Google地图瓦片兼容
- 坐标表示：[纬度, 经度]（注意顺序）

### 坐标获取方法
1. **高德坐标拾取器**：https://lbs.amap.com/tools/picker
2. **项目中的测量点**：通过双层循环计算相对偏移量

---

## 最小练习项目说明

创建 `leaflet-map-demo/` 文件夹，包含：

1. **index.html** - 单文件Vue 3 + Leaflet应用
2. 实现了：
   - 地图初始化（高德瓦片）
   - 添加circleMarker标记点
   - 点击标记弹出信息框
   - polygon闪烁高亮区域
   - zoom事件监听

### 运行方式
```bash
cd leaflet-map-demo
npx serve .   # 或 python -m http.server 8080
```

---

## 课后练习

1. **练习1**：在地图上添加一个新的固定监测点，位置在经度119.214，纬度32.241，显示"吊车"信息

2. **练习2**：修改监测点网格的行列数，创建5x5的监测点阵列

3. **练习3**：实现点击地图任意位置，动态添加一个新标记的功能

4. **练习4**：将闪烁多边形的闪烁频率从500ms改为1000ms
