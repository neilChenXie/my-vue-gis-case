# 第六课：ECharts图表集成

## 学习目标

1. 掌握ECharts在Vue中的引入和初始化
2. 理解ECharts标准配置结构（option对象）
3. 能够动态更新图表数据
4. 实现响应式图表（window.resize）

## 涉及项目文件

### 核心文件

| 文件 | 行数 | 作用 |
|------|------|------|
| [src/views/sspDistanceMonitor/data.js](src/views/sspDistanceMonitor/data.js) | 450行 | 8种图表配置定义 |
| [src/views/sspDistanceMonitor/sspEchart.vue](src/views/sspDistanceMonitor/sspEchart.vue) | 414行 | 图表渲染与数据更新 |

---

## 一、ECharts基础概念

### 1.1 什么是ECharts

ECharts是一个使用JavaScript实现的开源可视化库，兼容当前几乎所有的PC和移动端浏览器。主要用于数据可视化，提供了丰富的图表类型：折线图、柱状图、饼图、散点图、K线图、地图、热力图、关系图等。

### 1.2 图表配置结构（Option）

ECharts通过一个JavaScript对象来配置图表，这个对象通常包含以下属性：

```javascript
const option = {
  backgroundColor: '#transparent',    // 背景色
  title: {                             // 标题
    text: '标题',
    left: 'center'
  },
  tooltip: {},                         // 提示框
  legend: {},                          // 图例
  grid: {},                            // 直角坐标系网格
  xAxis: {},                           // x轴
  yAxis: {},                           // y轴
  series: []                           // 数据系列（核心）
}
```

---

## 二、项目中的ECharts配置

### 2.1 data.js文件结构

[data.js](src/views/sspDistanceMonitor/data.js) 包含8种图表配置：

| 图表名称 | 类型 | 用途 |
|---------|------|------|
| pieOption | 饼图 | 收费/通信/监控等系统分布 |
| shitingOption | 折线图 | 桩顶平面位置偏差 |
| monthPointOption | 折线图 | 月度正常/预警数据 |
| shitingAnalysisOption | 散点图 | 2D视图分析 |
| speedOption | 折线图 | X/Y轴偏移速度 |
| monitorStatisticOption | **堆叠柱状图** | 各结构段监测统计（重点） |
| monthPointStatisticOption | 饼图 | 预警类型分布 |
| monthShitingOption | 散点图 | 月度偏移情况 |

### 2.2 折线图配置详解

以[shitingOption:29-100](src/views/sspDistanceMonitor/data.js#L29-L100)为例：

```javascript
const shitingOption = {
  backgroundColor: 'transparent',     // 透明背景
  tooltip: {
    trigger: 'axis',                  // 触发类型：axis坐标轴触发
    axisPointer: {
      type: 'cross',                  //十字准心线
      label: { backgroundColor: '#6a7985' }
    }
  },
  legend: {
    data: ['桩顶平面位置偏差', '桩顶平面位置允许偏差'],
    type: 'scroll',                  // 图例滚动（数据多时）
    textStyle: { color: '#fff' },
    orient: 'horizontal'             // 水平布局
  },
  grid: {
    left: '3%', right: '4%', bottom: '2%', top: '20%',
    containLabel: true               // 包含标签
  },
  xAxis: [{
    type: 'category',               // 类目轴
    boundaryGap: false,              // 不从零开始
    data: [],                        // 数据动态填充
    axisLabel: { textStyle: { color: '#FFFFFF' }, rotate: 45 }
  }],
  yAxis: [{
    type: 'value',                   // 数值轴
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  }],
  series: [
    {
      name: '桩顶平面位置偏差',
      type: 'line',                  // 折线图
      stack: 'Total',                // 堆叠（可选）
      areaStyle: {},                 // 区域填充样式
      emphasis: { focus: 'series' },
      data: []                       // 数据动态填充
    }
  ]
}
```

### 2.3 堆叠柱状图配置详解

以[monitorStatisticOption:281-369](src/views/sspDistanceMonitor/data.js#L281-L369)为重点，这是项目中最复杂的图表：

```javascript
const monitorStatisticOption = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  legend: {
    data: ['正常', '三级预警', '二级预警', '一级预警', '严重告警'],
    textStyle: { color: '#fff' }
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: { textStyle: { color: '#FFFFFF' } },
    axisLine: { lineStyle: { color: '#fff' } }
  },
  yAxis: {
    type: 'value',
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  },
  series: [
    {
      name: '正常',
      type: 'bar',
      stack: 'total',                // 堆叠到同一个容器
      itemStyle: { color: '#82b340' },
      data: []
    },
    {
      name: '三级预警',
      type: 'bar',
      stack: 'total',                // 堆叠在同一组
      itemStyle: { color: '#5388e9' },
      data: []
    },
    // ... 其他预警级别
  ]
}
```

**堆叠柱状图特点**：
- 同一堆叠组的所有series堆叠在一起
- 总高度表示总和
- 适合展示构成关系（正常+各级预警=总数）

### 2.4 饼图配置详解

以[monthPointStatisticOption:371-404](src/views/sspDistanceMonitor/data.js#L371-L404)为例：

```javascript
const monthPointStatisticOption = {
  tooltip: { trigger: 'item' },       // item触发，鼠标悬停项目时
  legend: {
    bottom: 'center', right: 'right',
    textStyle: { color: '#fff' }
  },
  series: [{
    type: 'pie',
    radius: ['30%', '50%'],          // 环形饼图（内半径，外半径）
    center: ['40%', '50%'],          // 圆心位置
    avoidLabelOverlap: false,
    label: { show: false, position: 'center' },
    labelLine: { show: false },
    data: [
      { value: 1048, name: '正常', itemStyle: { color: '#82b340' } },
      { value: 735, name: '一级预警', itemStyle: { color: '#facc4b' } },
      // ...
    ]
  }]
}
```

---

## 三、ECharts在Vue中的使用

### 3.1 引入ECharts

项目中有两种引入方式：

**方式1：通过main.js全局引入**（项目使用）
```javascript
// src/main.js:8
import * as echarts from 'echarts'

// src/main.js:49-50：provide到全局
app.provide('$echarts', echarts)
```

**方式2：组件内单独引入**
```javascript
// sspEchart.vue:259
import * as echarts from 'echarts'
```

### 3.2 初始化图表

```javascript
// sspEchart.vue:186-189
const chartDom = document.getElementById('monitorStatistic')  // 获取DOM容器
if (chartDom) {
  const myChart = echarts.init(chartDom)                      // 初始化
  monitorStatisticOption.value && myChart.setOption(monitorStatisticOption.value)  // 设置配置
}
```

### 3.3 动态更新数据

有两种方式更新数据：

**方式1：重新赋值setOption**
```javascript
// 直接替换整个配置
myChart.setOption(newOption)
```

**方式2：修改配置对象后setOption**
```javascript
// sspEchart.vue:175-184
// 循环填充数据到配置对象
monitorStatistic.value.forEach((item) => {
  arr.push(filterX(item.areaId))
  monitorStatisticOption.value.series[0].data.push(item.normal)
  monitorStatisticOption.value.series[1].data.push(item.levelThree)
  // ...
})
monitorStatisticOption.value.xAxis.data = arr

// 然后setOption
myChart.setOption(monitorStatisticOption.value)
```

### 3.4 响应式处理

```javascript
// sspEchart.vue:190
window.addEventListener('resize', () => myChart.resize())
```

**重要**：每个图表实例都需要独立添加resize监听。

### 3.5 组件卸载时清理

```javascript
// sspEchart.vue（类似模式）
onBeforeUnmount(() => {
  // 移除resize监听
  window.removeEventListener('resize', myChart.resize)
  // 销毁图表实例
  myChart.dispose()
})
```

---

## 四、项目中的API调用与数据填充

### 4.1 并发请求数据

[sspEchart.vue:135-162](src/views/sspDistanceMonitor/sspEchart.vue#L135-L162)：

```javascript
const loadData = async () => {
  try {
    // 并发调用5个API
    const [response1, response2, response3, response4, response5] = await Promise.all([
      initApi('getHeadStatistic'),      // 统计概览
      initApi('getMonitorInfo'),        // 监测详情列表
      initApi('getMonthPoint'),         // 月度数据
      initApi('getMonthPointStatistic'),// 监测统计
      initApi('getMonitorStatistic')    // 监测统计（区域）
    ])

    // 分别赋值给响应式变量
    headStatistic.value = response1.data || {}
    monitorInfo.value = response2.data || []
    monthPoint.value = response3.data || []
    monthPointStatistic.value = response4.data || {}
    monitorStatistic.value = response5.data || []

    bus.emit('closeLoading', false)      // 通知父组件关闭loading
  } catch (error) {
    console.error(error)
  }

  nextTick(() => {
    // 数据更新后渲染图表
    getMonitorInfo()
    getMonthPoint()
    getMonthPointStatistic()
    getMonitorStatistic()
  })
}
```

**关键点**：
- 使用`Promise.all`并发请求，提高性能
- `nextTick`确保DOM更新后再初始化图表

### 4.2 各图表数据填充逻辑

#### 堆叠柱状图（getMonitorStatistic）
[sspEchart.vue:174-192](src/views/sspDistanceMonitor/sspEchart.vue#L174-L192)：

```javascript
const getMonitorStatistic = () => {
  const arr = []
  monitorStatistic.value.forEach((item) => {
    arr.push(filterX(item.areaId))                           // X轴：结构段名称
    monitorStatisticOption.value.series[0].data.push(item.normal)
    monitorStatisticOption.value.series[1].data.push(item.levelThree)
    monitorStatisticOption.value.series[2].data.push(item.levelTwo)
    monitorStatisticOption.value.series[3].data.push(item.levelOne)
    monitorStatisticOption.value.series[4].data.push(item.warningLevel)
  })
  monitorStatisticOption.value.xAxis.data = arr

  const chartDom = document.getElementById('monitorStatistic')
  if (chartDom) {
    const myChart = echarts.init(chartDom)
    monitorStatisticOption.value && myChart.setOption(monitorStatisticOption.value)
    window.addEventListener('resize', () => myChart.resize())
  }
}
```

#### 折线图（getMonthPoint）
[sspEchart.vue:194-215](src/views/sspDistanceMonitor/sspEchart.vue#L194-L215)：

```javascript
const getMonthPoint = () => {
  const alarmNumberArr = []
  const nomalNumberArr = []
  const xArr = []

  monthPoint.value.forEach((item) => {
    alarmNumberArr.push(item.alarmNumber)                   // 预警数据
    nomalNumberArr.push(item.nomalNumber)                   // 正常数据
    xArr.push(formatDate(item.date))                        // X轴：日期
  })

  monthPointOption.value.xAxis[0].data = xArr
  monthPointOption.value.series[0].data = alarmNumberArr
  monthPointOption.value.series[1].data = nomalNumberArr

  const chartDom = document.getElementById('monthPointBox')
  if (chartDom) {
    const myChart = echarts.init(chartDom)
    monthPointOption.value && myChart.setOption(monthPointOption.value)
    window.addEventListener('resize', () => myChart.resize())
  }
}
```

#### 饼图（getMonthPointStatistic）
[sspEchart.vue:217-230](src/views/sspDistanceMonitor/sspEchart.vue#L217-L230)：

```javascript
const getMonthPointStatistic = () => {
  // 修改饼图数据
  monthPointStatisticOption.value.series[0].data[0].value = monthPointStatistic.value.normal || 0
  monthPointStatisticOption.value.series[0].data[1].value = monthPointStatistic.value.levelOne || 0
  monthPointStatisticOption.value.series[0].data[2].value = monthPointStatistic.value.levelTwo || 0
  monthPointStatisticOption.value.series[0].data[3].value = monthPointStatistic.value.levelThree || 0
  monthPointStatisticOption.value.series[0].data[4].value = monthPointStatistic.value.warningLevel || 0

  const chartDom = document.getElementById('monthPointStatistic')
  if (chartDom) {
    const myChart = echarts.init(chartDom)
    monthPointStatisticOption.value && myChart.setOption(monthPointStatisticOption.value)
    window.addEventListener('resize', () => myChart.resize())
  }
}
```

---

## 五、ECharts图表类型速查

| 类型 | type值 | 适用场景 |
|------|--------|---------|
| 折线图 | `line` | 趋势变化、时间序列 |
| 柱状图 | `bar` | 类别对比、数量统计 |
| 饼图 | `pie` | 占比分布 |
| 散点图 | `scatter` | 分布关系、2D视图 |
| K线图 | `candlestick` | 股票/金融数据 |
| 雷达图 | `radar` | 多维度综合评价 |
| 仪表盘 | `gauge` | 单一指标进度 |
| 热力图 | `heatmap` | 密度/强度分布 |
| 地图 | `map` | 地理数据可视化 |

---

## 六、实践练习

### 练习1：创建一个简单折线图

按照最小练习项目创建要求，实现：
- 一个包含折线图和饼图的页面
- 标题、图例、坐标轴配置
- 数据动态填充

### 练习2：修改图表配置

在data.js中添加一个新的图表配置：
- 类型：柱状图
- 显示某公司Q1-Q4的销售额
- 包含2个系列：实际销售额、目标销售额

### 练习3：实现数据动态更新

在sspEchart.vue中添加一个刷新按钮，点击后重新加载数据并更新图表。

---

## 课程小结

### 关键知识点

1. **ECharts引入**：全局（main.js provide）或组件内import
2. **初始化流程**：获取DOM → `echarts.init()` → `setOption()`
3. **配置结构**：title/tooltip/legend/grid/xAxis/yAxis/series
4. **数据动态更新**：修改option对应属性 → `setOption()`
5. **响应式处理**：`window.addEventListener('resize', () => myChart.resize())`

### 下一步

第七课将学习Leaflet地图集成，掌握地图标记、图层叠加等核心功能。
