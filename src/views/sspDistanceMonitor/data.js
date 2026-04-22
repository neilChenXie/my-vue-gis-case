const pieOption = {
  series: [
    {
      type: 'pie',
      data: [
        { name: '收费系统', value: 93 },
        { name: '通信系统', value: 66 },
        { name: '监控系统', value: 52 },
        { name: '供配电系统', value: 34 },
        { name: '其他', value: 22 }
      ],
      radius: ['45%', '65%'],
      insideLabel: {
        show: false
      },
      outsideLabel: {
        labelLineEndLength: 10,
        formatter: '{percent}%\n{name}',
        style: {
          fontSize: 14,
          fill: '#fff'
        }
      }
    }
  ],
  color: ['#00baff', '#3de7c9', '#fff', '#ffc530', '#469f4b']
}

const shitingOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985'
      }
    }
  },
  legend: {
    data: ['桩顶平面位置偏差', '桩顶平面位置允许偏差'],
    type: 'scroll',
    textStyle: {
      color: '#fff'
    },
    orient: 'horizontal'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '2%',
    top: '20%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: [],
      axisLabel: {
        textStyle: {
          color: '#FFFFFF'
        },
        rotate: 45
      }
    }
  ],
  yAxis: [
    {
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#FFFFFF'
        }
      }
    }
  ],
  series: [
    {
      name: '桩顶平面位置偏差',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '桩顶平面位置允许偏差',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    }
  ]
}

const monthPointOption = {
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985'
      }
    }
  },
  legend: {
    data: ['正常', '预警'],
    type: 'scroll',
    textStyle: {
      color: '#fff'
    },
    orient: 'horizontal'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '15%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: [],
      axisLabel: {
        textStyle: {
          color: '#FFFFFF'
        },
        rotate: 45
      }
    }
  ],
  yAxis: [
    {
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#FFFFFF'
        }
      }
    }
  ],
  series: [
    {
      name: '正常',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '预警',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    }
  ]
}

const shitingAnalysisOption = {
  backgroundColor: '#fff',
  title: {
    text: '2D视图',
    textStyle: {
      color: '#000',
      fontSize: 12
    }
  },
  xAxis: {
    splitLine: {
      show: false
    }
  },
  yAxis: {
    splitLine: {
      show: false
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '20%',
    containLabel: true
  },
  series: [
    {
      symbolSize: 5,
      data: [],
      type: 'scatter'
    }
  ]
}

const speedOption = {
  title: {
    text: '本月桩体偏移时域分析（偏移速度监测）',
    left: 'center',
    textStyle: {
      color: '#fff',
      fontSize: 12
    }
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['X轴偏移速度', 'Y轴偏移速度'],
    top: '10%',
    type: 'scroll',
    textStyle: {
      color: '#fff'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
    borderColor: '#ffffff'
  },
  toolbox: {
    feature: {
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [],
    axisLabel: {
      textStyle: {
        color: '#FFFFFF'
      }
    },
    axisLine: {
      lineStyle: {
        color: '#fff'
      }
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      textStyle: {
        color: '#FFFFFF'
      }
    }
  },
  series: [
    {
      name: 'X轴偏移速度',
      type: 'line',
      stack: '',
      data: []
    },
    {
      name: 'Y轴偏移速度',
      type: 'line',
      stack: '',
      data: []
    }
  ]
}

const monitorStatisticOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  legend: {
    data: ['正常', '三级预警', '二级预警', '一级预警', '严重告警'],
    textStyle: {
      color: '#fff'
    }
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: {
      textStyle: {
        color: '#FFFFFF'
      }
    },
    axisLine: {
      lineStyle: {
        color: '#fff'
      }
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      textStyle: {
        color: '#FFFFFF'
      }
    }
  },
  series: [
    {
      name: '正常',
      type: 'bar',
      stack: 'total',
      itemStyle: {
        color: '#82b340'
      },
      data: []
    },
    {
      name: '三级预警',
      type: 'bar',
      stack: 'total',
      itemStyle: {
        color: '#5388e9'
      },
      data: []
    },
    {
      name: '二级预警',
      type: 'bar',
      stack: 'total',
      itemStyle: {
        color: '#fff83e'
      },
      data: []
    },
    {
      name: '一级预警',
      type: 'bar',
      stack: 'total',
      itemStyle: {
        color: '#facc4b'
      },
      data: []
    },
    {
      name: '严重告警',
      type: 'bar',
      stack: 'total',
      itemStyle: {
        color: '#bb2e2a'
      },
      data: []
    }
  ]
}

const monthPointStatisticOption = {
  tooltip: {
    trigger: 'item'
  },
  legend: {
    bottom: 'center',
    right: 'right',
    textStyle: {
      color: '#fff'
    }
  },
  series: [
    {
      type: 'pie',
      radius: ['30%', '50%'],
      center: ['40%', '50%'],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: 'center'
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 1048, name: '正常', itemStyle: { color: '#82b340' } },
        { value: 735, name: '一级预警', itemStyle: { color: '#facc4b' } },
        { value: 580, name: '二级预警', itemStyle: { color: '#fff83e' } },
        { value: 484, name: '三级预警', itemStyle: { color: '#5388e9' } },
        { value: 300, name: '严重告警', itemStyle: { color: '#bb2e2a' } }
      ]
    }
  ]
}

const monthShitingOption = {
  backgroundColor: '#fff',
  title: {
    text: '本月桩体偏移情况',
    textStyle: {
      color: '#000',
      fontSize: 12
    }
  },
  xAxis: {
    splitLine: {
      show: false
    }
  },
  yAxis: {
    splitLine: {
      show: false
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '15%',
    containLabel: true
  },
  series: [
    {
      symbolSize: 5,
      data: [],
      type: 'scatter'
    }
  ]
}

export {
  pieOption,
  shitingOption,
  shitingAnalysisOption,
  speedOption,
  monitorStatisticOption,
  monthPointOption,
  monthPointStatisticOption,
  monthShitingOption
}
