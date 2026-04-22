<template>
  <div
    class="popOver draggable-box"
    id="popOver"
    :style="{ top: boxTop + 'px', left: boxLeft + 'px' }"
    @mousedown="startDrag"
    @mousemove="doDrag"
    @mouseup="stopDrag"
  >
    <dv-border-box-11
      class="box"
      :title="`桩编号：${popObj.pointNumber}`"
      :color="['#4BF1F2', 'rgba(0, 0, 0, 0.5)']"
      backgroundColor="rgba(70, 92, 121, 0.7)"
    >
      <i class="el-icon-circle-close" @click="handleClose"></i>
      <div class="tabs">
        <div @click="handleClick" :class="{ active: isInfo }">基本信息</div>
        <div @click="handleClick" :class="{ active: !isInfo }">偏移分析</div>
      </div>
      <div v-if="isInfo" class="info">
        <div class="text">
          <div class="ellipsis">
            结构段：{{ popObj.areaName || '暂无信息' }}
          </div>
          <div class="ellipsis">
            排架号：{{ popObj.pointNumber || '暂无信息' }}
          </div>
          <div class="ellipsis">
            顶桩标高：{{ popObj.pointHeight || '暂无信息' }}
          </div>
        </div>
        <div class="lastItem ellipsis">
          钢管桩偏移值（允许偏差）：{{ popObj.shifting || '暂无信息' }}
        </div>
        <div class="todayData ellipsis">今日实时监测数据：</div>

        <div class="chart">
          <div class="leftBox" id="shitingAnalysis" style="height: 150px"></div>
          <div class="rightBox" id="shitingBox" style="height: 150px"></div>
        </div>
      </div>
      <div v-if="!isInfo" class="analysis">
        <div class="leftBox" id="monthShiting" style="height: 216px"></div>
        <div class="rightBox" id="speedBox" style="height: 216px"></div>
      </div>
    </dv-border-box-11>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, inject } from 'vue'
import * as echarts from 'echarts'
import {
  shitingOption,
  shitingAnalysisOption,
  speedOption,
  monthShitingOption
} from './data.js'

const props = defineProps({
  popObj: {
    type: Object,
    default: () => ({})
  },
  ifWarning: {
    type: Boolean,
    default: false
  }
})

const bus = inject('bus')
const http = inject('http')

const isInfo = ref(true)
const shitingOptionData = ref({ ...shitingOption })
const shitingAnalysisOptionData = ref({ ...shitingAnalysisOption })
const speedOptionData = ref({ ...speedOption })
const monthShitingOptionData = ref({ ...monthShitingOption })

const maxArr = ref([])
const allowShiftingArr = ref([])
const xArr = ref([])
const xyAxisArr = ref([])
const shitingBox = ref(null)
const shitingAnalysis = ref(null)
const speedBox = ref(null)
const monthShiting = ref(null)
const shitting = ref({})
const svgElement = ref(null)
const isOriginal = ref(true)
const originalFill = ref('#f00')
const timerId = ref(null)

const dragging = ref(false)
const boxTop = ref(0)
const boxLeft = ref(0)
const mouseX = ref(0)
const mouseY = ref(0)

onMounted(() => {
  getCenter()
  initShitingChart()
  initShitingAnalysis()

  if (props.ifWarning) {
    animateFill()
  }

  window.addEventListener('resize', () => {
    getCenter()
  })
})

onBeforeUnmount(() => {
  if (timerId.value) {
    clearInterval(timerId.value)
  }
})

const startDrag = (event) => {
  dragging.value = true
  mouseX.value = event.clientX - boxLeft.value
  mouseY.value = event.clientY - boxTop.value
}

const doDrag = (event) => {
  if (dragging.value) {
    boxTop.value = event.clientY - mouseY.value
    boxLeft.value = event.clientX - mouseX.value
  }
}

const stopDrag = () => {
  dragging.value = false
}

const getCenter = () => {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  boxLeft.value = viewportWidth / 2
  boxTop.value = viewportHeight / 3
}

const getShitting = () => {
  http.get('/port/getShifting', {
    params: { pointId: '28710' }
  }).then((res) => {
    shitting.value = res.data
    const xArrTemp = []
    const yArr = []
    const yArr1 = []

    res.data.X.forEach((item) => {
      yArr.push(item.max)
    })
    res.data.Y.forEach((item) => {
      yArr1.push(item.max)
    })
    res.data.Y.forEach((item) => {
      xArrTemp.push(formatDate(item.time))
    })

    speedOptionData.value.xAxis[0].data = xArrTemp
    speedOptionData.value.series[0].data = yArr
    speedOptionData.value.series[1].data = yArr1
  })
}

const initShitingChart = () => {
  if (props.popObj.arrays) {
    props.popObj.arrays.forEach((item) => {
      maxArr.value.push(item.max)
      allowShiftingArr.value.push(item.allowShifting)
      xArr.value.push(formatDate(item.time))
      xyAxisArr.value.push([item.X, item.Y])
    })

    shitingOptionData.value.xAxis[0].data = xArr.value
    shitingOptionData.value.series[0].data = maxArr.value
    shitingOptionData.value.series[1].data = allowShiftingArr.value
    shitingAnalysisOptionData.value.series[0].data = xyAxisArr.value

    shitingBox.value = document.getElementById('shitingBox')
    if (shitingBox.value) {
      const myChart = echarts.init(shitingBox.value)
      shitingOptionData.value && myChart.setOption(shitingOptionData.value)
      window.addEventListener('resize', () => myChart.resize())
    }
  }
}

const initShitingAnalysis = () => {
  shitingAnalysis.value = document.getElementById('shitingAnalysis')
  if (shitingAnalysis.value) {
    const myChart1 = echarts.init(shitingAnalysis.value)
    shitingAnalysisOptionData.value && myChart1.setOption(shitingAnalysisOptionData.value)
    window.addEventListener('resize', () => myChart1.resize())
  }
}

const initSpeed = () => {
  monthShitingOptionData.value.series[0].data = []
  http.get('/port/getShifting', {
    params: { pointId: '28710' }
  }).then((res) => {
    shitting.value = res.data

    shitting.value.X.forEach((item) =>
      shitting.value.Y.forEach((a) => {
        if (a.time === item.time) {
          monthShitingOptionData.value.series[0].data.push([item.max, a.max])
        }
      })
    )

    const xArrTemp = []
    const yArr = []
    const yArr1 = []

    res.data.X.forEach((item) => {
      yArr.push(item.max)
    })
    res.data.Y.forEach((item) => {
      yArr1.push(item.max)
    })
    res.data.Y.forEach((item) => {
      xArrTemp.push(formatDate(item.time))
    })

    speedOptionData.value.xAxis.data = xArrTemp
    speedOptionData.value.series[0].data = yArr
    speedOptionData.value.series[1].data = yArr1

    nextTick(() => {
      speedBox.value = document.getElementById('speedBox')
      if (speedBox.value) {
        const myChart2 = echarts.init(speedBox.value)
        speedOptionData.value && myChart2.setOption(speedOptionData.value)
        window.addEventListener('resize', () => myChart2.resize())
      }

      monthShiting.value = document.getElementById('monthShiting')
      if (monthShiting.value) {
        const myChart1 = echarts.init(monthShiting.value)
        monthShitingOptionData.value && myChart1.setOption(monthShitingOptionData.value)
        window.addEventListener('resize', () => myChart1.resize())
      }
    })
  })
}

const formatDate = (date) => {
  const d = new Date(date)
  const day = d.getDate()
  const month = d.getMonth() + 1
  return `${month}/${day}`
}

const handleClick = () => {
  isInfo.value = !isInfo.value

  if (shitingBox.value) {
    echarts.getInstanceByDom(shitingBox.value)?.dispose()
  }
  if (shitingAnalysis.value) {
    echarts.getInstanceByDom(shitingAnalysis.value)?.dispose()
  }
  if (speedBox.value) {
    echarts.getInstanceByDom(speedBox.value)?.dispose()
  }
  if (monthShiting.value) {
    echarts.getInstanceByDom(monthShiting.value)?.dispose()
  }

  if (isInfo.value) {
    nextTick(() => {
      initShitingChart()
      initShitingAnalysis()
    })
  } else {
    nextTick(() => {
      initSpeed()
    })
  }
}

const handleClose = () => {
  bus.emit('closePopover', false)
}

const animateFill = () => {
  timerId.value = setInterval(() => {
    if (svgElement.value) {
      if (isOriginal.value) {
        svgElement.value.setAttribute('fill', '#bb2e2a')
        isOriginal.value = false
      } else {
        svgElement.value.setAttribute('fill', originalFill.value)
        isOriginal.value = true
      }
    }
  }, 800)
}
</script>

<style scoped>
.popOver {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -60%);
  width: 30%;
  height: auto;
  z-index: 99;
  box-sizing: border-box;
  pointer-events: auto;
}

.box {
  padding: 20px;
  padding-top: 60px;
  pointer-events: none;
  box-sizing: border-box;
}

.el-icon-circle-close {
  position: absolute;
  right: 0;
  top: -25px;
  color: aqua;
  z-index: 100;
  pointer-events: auto;
}

.tabs {
  z-index: 100;
  pointer-events: auto;
  display: flex;
  justify-content: space-around;
  background-color: rgba(0, 0, 0, 0.5);
  color: #fff;
  padding: 10px 0;
}

.tabs .active {
  color: aqua;
}

.info {
  text-align: left !important;
  height: calc(100% - 60px) !important;
}

.info .text div {
  display: inline-block;
  width: 33%;
  height: 20px;
  line-height: 20px;
  font-size: 12px;
  color: #fff;
  text-align: left;
}

.info .lastItem {
  width: 100% !important;
  display: inline-block;
  height: 20px;
  line-height: 20px;
  font-size: 12px;
  color: #fff;
  text-align: left;
}

.info .todayData {
  width: 100% !important;
  display: inline-block;
  height: 20px;
  line-height: 20px;
  font-size: 12px;
  color: #fff;
  text-align: left;
}

.ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.ellipsis:hover {
  width: auto;
  white-space: normal;
  overflow: visible;
}

.chart {
  display: flex;
  margin-top: 10px;
  height: calc(100% - 60px) !important;
  pointer-events: auto;
  background-color: rgba(70, 92, 121, 0.7);
  border: 1px solid #3a6489;
  box-shadow: 0px 0px 5px 5px #497499;
}

.chart .leftBox {
  flex: 2;
  padding: 20px;
  padding-bottom: 30px;
  box-sizing: border-box;
}

.chart .rightBox {
  color: #fff;
  flex: 3;
  pointer-events: auto;
}

.analysis {
  display: flex;
  margin-top: 10px;
  height: calc(100% - 60px) !important;
  pointer-events: auto;
  background-color: rgba(70, 92, 121, 0.7);
  border: 1px solid #3a6489;
  box-shadow: 0px 0px 5px 5px #497499;
}

.analysis .leftBox {
  flex: 2;
  padding: 20px;
  padding-bottom: 30px;
  box-sizing: border-box;
}

.analysis .rightBox {
  color: #fff;
  flex: 3;
  pointer-events: auto;
}
</style>
