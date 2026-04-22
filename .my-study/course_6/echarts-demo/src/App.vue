<template>
  <div>
    <h1>ECharts 图表练习</h1>

    <div class="controls">
      <button @click="refreshData">刷新数据</button>
      <button @click="changeLineType">{{ lineType === 'line' ? '切换为折线图' : '切换为柱状图' }}</button>
    </div>

    <div class="charts-container">
      <!-- 折线图/柱状图容器 -->
      <div class="chart-box">
        <div class="chart-title">季度销售额趋势</div>
        <div id="lineChart" style="width: 100%; height: 280px;"></div>
      </div>

      <!-- 饼图容器 -->
      <div class="chart-box">
        <div class="chart-title">预警类型分布</div>
        <div id="pieChart" style="width: 100%; height: 280px;"></div>
      </div>

      <!-- 堆叠柱状图容器 -->
      <div class="chart-box">
        <div class="chart-title">部门任务完成情况</div>
        <div id="stackChart" style="width: 100%; height: 280px;"></div>
      </div>

      <!-- 散点图容器 -->
      <div class="chart-box">
        <div class="chart-title">散点分布图</div>
        <div id="scatterChart" style="width: 100%; height: 280px;"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, inject } from 'vue'
import { lineOption, pieOption, stackOption, scatterOption } from './chartsConfig.js'

const echarts = inject('$echarts')

let lineChartInstance = null
let pieChartInstance = null
let stackChartInstance = null
let scatterChartInstance = null

let lineType = 'line'

// 季度数据
const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
const salesData = [320, 450, 380, 520]
const targetData = [300, 400, 350, 500]

// 预警分布数据
const warningData = [
  { value: 1048, name: '正常', itemStyle: { color: '#82b340' } },
  { value: 735, name: '一级预警', itemStyle: { color: '#facc4b' } },
  { value: 580, name: '二级预警', itemStyle: { color: '#fff83e' } },
  { value: 484, name: '三级预警', itemStyle: { color: '#5388e9' } },
  { value: 300, name: '严重告警', itemStyle: { color: '#bb2e2a' } }
]

// 堆叠柱状图数据（部门任务完成情况）
const departments = ['技术部', '销售部', '运营部', '财务部']
const completedData = [85, 72, 90, 68]
const inProgressData = [10, 18, 5, 22]
const pendingData = [5, 10, 5, 10]

// 散点图数据
const scatterData = [
  [10, 20], [15, 35], [25, 15], [30, 45], [40, 30],
  [50, 55], [60, 40], [70, 65], [80, 50], [85, 75]
]

const initLineChart = () => {
  const chartDom = document.getElementById('lineChart')
  if (!chartDom) return

  lineChartInstance = echarts.init(chartDom)

  // 动态设置series类型
  const option = {
    ...lineOption,
    xAxis: [{ type: 'category', data: quarters }],
    series: [
      {
        name: '实际销售额',
        type: lineType,
        data: salesData,
        areaStyle: lineType === 'line' ? {} : undefined,
        itemStyle: { color: '#00baff' }
      },
      {
        name: '目标销售额',
        type: lineType,
        data: targetData,
        areaStyle: lineType === 'line' ? {} : undefined,
        itemStyle: { color: '#3de7c9' }
      }
    ]
  }

  lineChartInstance.setOption(option)
}

const initPieChart = () => {
  const chartDom = document.getElementById('pieChart')
  if (!chartDom) return

  pieChartInstance = echarts.init(chartDom)

  const option = {
    ...pieOption,
    series: [{
      ...pieOption.series[0],
      data: warningData
    }]
  }

  pieChartInstance.setOption(option)
}

const initStackChart = () => {
  const chartDom = document.getElementById('stackChart')
  if (!chartDom) return

  stackChartInstance = echarts.init(chartDom)

  const option = {
    ...stackOption,
    xAxis: [{ type: 'category', data: departments }],
    series: [
      {
        name: '已完成',
        type: 'bar',
        stack: 'total',
        data: completedData,
        itemStyle: { color: '#82b340' }
      },
      {
        name: '进行中',
        type: 'bar',
        stack: 'total',
        data: inProgressData,
        itemStyle: { color: '#00baff' }
      },
      {
        name: '待处理',
        type: 'bar',
        stack: 'total',
        data: pendingData,
        itemStyle: { color: '#ffc530' }
      }
    ]
  }

  stackChartInstance.setOption(option)
}

const initScatterChart = () => {
  const chartDom = document.getElementById('scatterChart')
  if (!chartDom) return

  scatterChartInstance = echarts.init(chartDom)

  const option = {
    ...scatterOption,
    series: [{
      type: 'scatter',
      symbolSize: 15,
      data: scatterData,
      itemStyle: { color: '#00baff' }
    }]
  }

  scatterChartInstance.setOption(option)
}

const refreshData = () => {
  // 模拟数据更新：随机改变数值
  const newSalesData = salesData.map(v => v + Math.floor(Math.random() * 100 - 50))
  const newTargetData = targetData.map(v => v + Math.floor(Math.random() * 50 - 25))

  const lineOption = {
    xAxis: [{ type: 'category', data: quarters }],
    series: [
      { name: '实际销售额', type: lineType, data: newSalesData, itemStyle: { color: '#00baff' } },
      { name: '目标销售额', type: lineType, data: newTargetData, itemStyle: { color: '#3de7c9' } }
    ]
  }

  lineChartInstance && lineChartInstance.setOption(lineOption)

  // 更新预警数据
  const newWarningData = warningData.map(item => ({
    ...item,
    value: Math.max(0, item.value + Math.floor(Math.random() * 200 - 100))
  }))

  const pieOptionNew = {
    series: [{ data: newWarningData }]
  }
  pieChartInstance && pieChartInstance.setOption(pieOptionNew)
}

const changeLineType = () => {
  lineType = lineType === 'line' ? 'bar' : 'line'
  initLineChart()
}

const handleResize = () => {
  lineChartInstance && lineChartInstance.resize()
  pieChartInstance && pieChartInstance.resize()
  stackChartInstance && stackChartInstance.resize()
  scatterChartInstance && scatterChartInstance.resize()
}

onMounted(() => {
  initLineChart()
  initPieChart()
  initStackChart()
  initScatterChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  lineChartInstance && lineChartInstance.dispose()
  pieChartInstance && pieChartInstance.dispose()
  stackChartInstance && stackChartInstance.dispose()
  scatterChartInstance && scatterChartInstance.dispose()
})
</script>
