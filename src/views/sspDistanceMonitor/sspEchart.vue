<template>
  <div class="contetnBox">
    <div class="one">
      <div>
        <span>钢管桩总数</span><span>{{ headStatistic.pointNumber || 0 }}</span>
      </div>
      <div>
        <span>整体监测完成率</span><span>{{ headStatistic.curCompletePoint || 0 }}</span>
      </div>
      <div>
        <span>今日在线监测数量</span><span>{{ headStatistic.curPoint || 0 }}</span>
      </div>
      <div>
        <span>钢管桩偏移预警数</span><span>{{ headStatistic.warningNumber || 0 }}</span>
      </div>
    </div>
    <div class="two">
      <IconText iconClass="el-icon-s-data" text="实时监测"></IconText>

      <el-table
        :data="monitorInfo"
        ref="scrollTableRef"
        height="80%"
        :cell-class-name="tableCellClassName"
        @cell-mouse-enter="handleMouseEnter"
        @cell-mouse-leave="handleMouseLeave"
      >
        <el-table-column type="index" label="序号" width="50">
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="pointName" label="桩号">
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="pointType" label="桩类型">
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="status" label="状态">
        </el-table-column>
        <el-table-column show-overflow-tooltip label="监测值">
          <template #default="scope">
            {{ Math.round(scope.row.monitorNumber * 100) / 100 }}
          </template>
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="normalNumber" label="参考值">
        </el-table-column>
        <el-table-column show-overflow-tooltip prop="monitorTime" label="监测时间">
        </el-table-column>
      </el-table>
    </div>
    <div class="three">
      <IconText iconClass="el-icon-s-data" text="今日各结构段钢管桩监测情况:"></IconText>
      <div id="monitorStatistic" style="min-height: 200px"></div>
    </div>
    <div class="four">
      <div class="leftItem">
        <IconText iconClass="el-icon-s-data" text="本月钢管桩监测情况"></IconText>
        <div id="monthPointBox" style="min-height: 200px"></div>
      </div>
      <div class="rightItem">
        <IconText iconClass="el-icon-s-data" text="预警类型分布"></IconText>
        <div id="monthPointStatistic" style="min-height: 200px"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import IconText from '../components/icon-text.vue'
import {
  monitorStatisticOption as monitorStatisticOptionBase,
  monthPointOption as monthPointOptionBase,
  monthPointStatisticOption as monthPointStatisticOptionBase
} from './data.js'

const props = defineProps({
  selectOptions: {
    type: Array,
    default: () => []
  }
})

const bus = inject('bus')
const http = inject('http')

const monitorStatisticOption = ref({ ...monitorStatisticOptionBase })
const monthPointOption = ref({ ...monthPointOptionBase })
const monthPointStatisticOption = ref({ ...monthPointStatisticOptionBase })
const headStatistic = ref({})
const intervalId = ref(null)
const monitorInfo = ref([])
const monthPoint = ref([])
const monthPointStatistic = ref({})
const monitorStatistic = ref([])
const scrollTableRef = ref(null)

onMounted(() => {
  startScrolling()
  loadData()
})

onBeforeUnmount(() => {
  stopScrolling()
})

const startScrolling = () => {
  if (intervalId.value) {
    stopScrolling()
  }
  nextTick(() => {
    const tableBody = scrollTableRef.value?.$el?.querySelector('.el-table__body-wrapper')
    if (tableBody) {
      intervalId.value = setInterval(() => {
        tableBody.scrollTop += 1
        if (tableBody.scrollHeight === tableBody.scrollTop + tableBody.clientHeight) {
          tableBody.scrollTop = 0
        }
      }, 100)
    }
  })
}

const stopScrolling = () => {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

const handleMouseEnter = () => {
  stopScrolling()
}

const handleMouseLeave = () => {
  startScrolling()
}

const loadData = async () => {
  try {
    const [response1, response2, response3, response4, response5] = await Promise.all([
      initApi('getHeadStatistic'),
      initApi('getMonitorInfo'),
      initApi('getMonthPoint'),
      initApi('getMonthPointStatistic'),
      initApi('getMonitorStatistic')
    ])

    headStatistic.value = response1.data || {}
    monitorInfo.value = response2.data || []
    monthPoint.value = response3.data || []
    monthPointStatistic.value = response4.data || {}
    monitorStatistic.value = response5.data || []

    bus.emit('closeLoading', false)
  } catch (error) {
    console.error(error)
  }

  nextTick(() => {
    getMonitorInfo()
    getMonthPoint()
    getMonthPointStatistic()
    getMonitorStatistic()
  })
}

const initApi = (api) => {
  return http.get('/port/' + api)
}

const getMonitorInfo = () => {
  monitorInfo.value.forEach((item) => {
    monitorInfo.value.push(item)
  })
}

const getMonitorStatistic = () => {
  const arr = []
  monitorStatistic.value.forEach((item) => {
    arr.push(filterX(item.areaId))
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

const getMonthPoint = () => {
  const alarmNumberArr = []
  const nomalNumberArr = []
  const xArr = []

  monthPoint.value.forEach((item) => {
    alarmNumberArr.push(item.alarmNumber)
    nomalNumberArr.push(item.nomalNumber)
    xArr.push(formatDate(item.date))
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

const getMonthPointStatistic = () => {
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

const formatDate = (date) => {
  const d = new Date(date)
  const day = d.getDate()
  const month = d.getMonth() + 1
  return `${month}/${day}`
}

const tableCellClassName = ({ row }) => {
  if (row.status === '一级预警') {
    return 'levelOne'
  } else if (row.status === '二级预警') {
    return 'levelTwo'
  } else if (row.status === '三级预警') {
    return 'levelThree'
  } else if (row.status === '严重告警') {
    return 'levelFour'
  }
  return 'noLevel'
}

const filterX = (id) => {
  const matchedItem = props.selectOptions.find((item) => item.measAreaId === id)
  return matchedItem ? matchedItem.name : '未知结构段'
}

// Need to import inject
import { inject } from 'vue'
import * as echarts from 'echarts'
</script>

<style scoped>
.contetnBox {
  width: 640px;
  height: calc(100vh - 65px);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  z-index: 3;
  flex-direction: column;
  justify-content: space-around;
  position: relative;
  background-color: rgba(0, 0, 0, 0.5);
  overflow: auto;
  pointer-events: auto !important;
}

.contetnBox div {
  margin-bottom: 5px;
}

.contetnBox .one {
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-size: 14px;
  font-weight: 550;
  box-sizing: border-box;
}

.contetnBox .one div {
  width: 24%;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  background-color: rgb(16, 67, 109);
  border: 1px solid #497499;
  box-shadow: 0px 0px 5px 5px #497499;
}

.contetnBox .two {
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #497499;
  box-shadow: 0px 0px 5px 5px #497499;
  background-size: 100% 100%;
  background-attachment: fixed;
  padding: 5px;
  box-sizing: border-box;
}

.contetnBox .two .row-item {
  height: 30px !important;
  line-height: 30px !important;
}

.contetnBox .three {
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #3a6489;
  box-shadow: 0px 0px 5px 5px #497499;
  box-sizing: border-box;
}

.contetnBox .four {
  background-color: rgba(70, 92, 121, 0.6);
  border: 1px solid #3a6489;
  box-shadow: 0px 0px 5px 5px #497499;
  display: flex;
  box-sizing: border-box;
  padding: 5px;
}

.contetnBox .four .leftItem,
.contetnBox .four .rightItem {
  flex: 1;
  color: #fff;
}

:deep(.el-table) {
  overflow: auto;
}

.el-table::before {
  height: 0;
}

:deep(.el-table__body-wrapper::-webkit-scrollbar) {
  display: none;
}

:deep(.el-table),
:deep(.el-table__expanded-cell) {
  background-color: transparent !important;
}

:deep(.el-table__cell) {
  padding: 5px 0 !important;
}

:deep(.el-table th),
:deep(.el-table tr),
:deep(.el-table td) {
  background-color: transparent !important;
  border: 0;
  color: #fff;
  font-size: 14;
}

:deep(.el-table td.el-table__cell) {
  border: 0;
}

:deep(.el-table th.el-table__cell.is-leaf) {
  border: 0;
}

:deep(.el-table .levelOne) {
  color: #facc4b;
}

:deep(.el-table .levelTwo) {
  color: #fff83e;
}

:deep(.el-table .levelThree) {
  color: #5388e9;
}

:deep(.el-table .levelFour) {
  color: #bb2e2a;
}

:deep(.el-table .noLevel) {
  color: #82b340 !important;
}

::-webkit-scrollbar {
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
