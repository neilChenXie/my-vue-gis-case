// ECharts 图表配置 - 可直接复制到项目中使用

// 1. 基础折线图配置
const lineOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'cross' }
  },
  legend: {
    data: ['实际销售额', '目标销售额'],
    textStyle: { color: '#fff' },
    orient: 'horizontal'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '15%',
    containLabel: true
  },
  xAxis: [{
    type: 'category',
    boundaryGap: false,
    data: [],
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  }],
  yAxis: [{
    type: 'value',
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  }],
  series: []
}

// 2. 饼图配置
const pieOption = {
  tooltip: { trigger: 'item' },
  legend: {
    bottom: 'center',
    right: 'right',
    textStyle: { color: '#fff' }
  },
  series: [{
    type: 'pie',
    radius: ['30%', '50%'],
    center: ['40%', '50%'],
    avoidLabelOverlap: false,
    label: { show: false, position: 'center' },
    labelLine: { show: false },
    data: []
  }]
}

// 3. 堆叠柱状图配置
const stackOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  legend: {
    data: ['已完成', '进行中', '待处理'],
    textStyle: { color: '#fff' }
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  },
  yAxis: {
    type: 'value',
    axisLabel: { textStyle: { color: '#FFFFFF' } }
  },
  series: [
    {
      name: '已完成',
      type: 'bar',
      stack: 'total',
      data: [],
      itemStyle: { color: '#82b340' }
    },
    {
      name: '进行中',
      type: 'bar',
      stack: 'total',
      data: [],
      itemStyle: { color: '#00baff' }
    },
    {
      name: '待处理',
      type: 'bar',
      stack: 'total',
      data: [],
      itemStyle: { color: '#ffc530' }
    }
  ]
}

// 4. 散点图配置
const scatterOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'item'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLabel: { textStyle: { color: '#FFFFFF' } },
    splitLine: { show: false }
  },
  yAxis: {
    type: 'value',
    axisLabel: { textStyle: { color: '#FFFFFF' } },
    splitLine: { show: false }
  },
  series: [{
    type: 'scatter',
    symbolSize: 10,
    data: [],
    itemStyle: { color: '#00baff' }
  }]
}

export {
  lineOption,
  pieOption,
  stackOption,
  scatterOption
}
