<template>
  <div class="contetnBox">
    <div class="one">
      <IconText iconClass="el-icon-s-data" text="环境监测"></IconText>
      <div class="infoBox">
        <div><span>钢管桩总数</span><span>0</span></div>
        <div><span>整体监测完成率</span><span>0</span></div>
        <div><span>今日在线监测数量</span><span>0</span></div>
        <div><span>钢管桩偏移预警数</span><span>0</span></div>
      </div>
      <div class="waterChart">
        <div class="top">
          <IconText iconClass="el-icon-s-data" text="本月水位趋势"></IconText>
          <div class="my-tabs">
            <span :class="{ active: activeTab === 'tab1' }" @click="changeTab('tab1')">按天统计</span>
            <span :class="{ active: activeTab === 'tab2' }" @click="changeTab('tab2')">按月统计</span>
          </div>
        </div>
        <div class="bottom" id="waterBox" style="height: 100%"></div>
      </div>
    </div>
    <div class="two">
      <IconText iconClass="el-icon-s-data" text="物联设备"></IconText>
      <div class="infoBox">
        <div><span>钢管桩总数</span><span>0</span></div>
        <div><span>整体监测完成率</span><span>0</span></div>
        <div><span>今日在线监测数量</span><span>0</span></div>
        <div><span>钢管桩偏移预警数</span><span>0</span></div>
      </div>
      <div class="chartBox">
        <div class="lineChart" id="lineChart" style="height: 100%; width: 50%"></div>
        <div class="pieChart" id="pieChart" style="height: 100%; width: 50%"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import * as echarts from 'echarts'
import IconText from '../components/icon-text.vue'

const bus = inject('bus')
const http = inject('http')

const activeTab = ref('tab1')

onMounted(async () => {
  try {
    bus.emit('closeLoading', false)
  } catch (error) {
    console.error(error)
  }

  initwater()
  initMonitorCurr()
  initMonitorFB()
})

const changeTab = (tab) => {
  activeTab.value = tab
}

const initApi = (api) => {
  return http.get('/port/' + api)
}

const initwater = () => {
  const chartDom = document.getElementById('waterBox')
  if (!chartDom) return

  const myChart = echarts.init(chartDom)
  const option = {
    title: {
      text: 'Stacked Line'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['Email']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    toolbox: {
      feature: {
        saveAsImage: {}
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Email',
        type: 'line',
        stack: 'Total',
        data: [120, 132, 101, 134, 90, 230, 210]
      }
    ]
  }

  option && myChart.setOption(option)
  window.addEventListener('resize', () => myChart.resize())
}

const initMonitorCurr = () => {
  const chartDom = document.getElementById('lineChart')
  if (!chartDom) return

  const myChart = echarts.init(chartDom)
  const option = {
    title: {
      text: 'Stacked Line'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['Email']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    toolbox: {
      feature: {
        saveAsImage: {}
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Email',
        type: 'line',
        stack: 'Total',
        data: [120, 132, 101, 134, 90, 230, 210]
      }
    ]
  }

  option && myChart.setOption(option)
  window.addEventListener('resize', () => myChart.resize())
}

const initMonitorFB = () => {
  const chartDom = document.getElementById('pieChart')
  if (!chartDom) return

  const myChart = echarts.init(chartDom)
  const option = {
    title: {
      text: 'Referer of a Website',
      subtext: 'Fake Data',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 1048, name: 'Search Engine' },
          { value: 735, name: 'Direct' },
          { value: 580, name: 'Email' },
          { value: 484, name: 'Union Ads' },
          { value: 300, name: 'Video Ads' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }

  option && myChart.setOption(option)
  window.addEventListener('resize', () => myChart.resize())
}
</script>

<style scoped>
.contetnBox {
  width: 640px;
  height: calc(100% - 40px);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  z-index: 3;
  flex-direction: column;
  justify-content: space-around;
  position: relative;
  background-color: rgba(0, 0, 0, 0.5);
  overflow: auto;
  pointer-events: auto;
}

.contetnBox div {
  margin-bottom: 5px;
}

.contetnBox .one {
  flex: 1;
  color: #fff;
  font-size: 14px;
  font-weight: 550;
  box-sizing: border-box;
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #497499;
  box-shadow: 0px 0px 5px 5px #497499;
}

.contetnBox .one .infoBox div,
.contetnBox .two .infoBox div {
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #497499;
  box-shadow: 0px 0px 5px 5px #497499;
}

.contetnBox .one .infoBox,
.contetnBox .two .infoBox {
  flex: 3;
  height: 20%;
  display: flex;
  justify-content: space-around;
}

.contetnBox .one .waterChart {
  height: 70%;
}

.contetnBox .two {
  flex: 1;
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #497499;
  box-shadow: 0px 0px 5px 5px #497499;
  background-size: 100% 100%;
  background-attachment: fixed;
  padding: 5px;
  height: 30%;
  box-sizing: border-box;
  color: #fff;
}

.contetnBox .two .row-item {
  height: 30px !important;
  line-height: 30px !important;
}

.contetnBox .two .chartBox {
  display: flex;
  height: 70%;
}

.titleText {
  font-size: 16px;
  font-weight: 500;
  color: #fff;
  padding: 10px 0 0 10px;
}

.contetnBox .one .lineChart .top {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
}

.contetnBox .one .lineChart .top span {
  padding: 5px;
  color: #fff;
}

.contetnBox .one .lineChart .top span.active {
  color: #3dcbc0;
}

.contetnBox .one .lineChart .top ::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-thumb {
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
}

::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.4);
}
</style>
