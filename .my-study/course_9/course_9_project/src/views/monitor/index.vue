<template>
  <div class="monitor-container">
    <div class="header">
      <h2>实时监测</h2>
    </div>
    <div class="stats">
      <div class="stat-item">
        <span class="label">监测点总数</span>
        <span class="value">128</span>
      </div>
      <div class="stat-item">
        <span class="label">在线数量</span>
        <span class="value">120</span>
      </div>
      <div class="stat-item warning">
        <span class="label">预警数量</span>
        <span class="value">8</span>
      </div>
    </div>
    <div class="chart-area">
      <div class="chart-placeholder">
        <p>图表区域</p>
      </div>
    </div>
    <popoverView v-if="showPopover" :data="popData"></popoverView>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import popoverView from './popover.vue'

const bus = inject('bus')
const showPopover = ref(false)
const popData = ref({})

onMounted(() => {
  bus.on('getPointInfo', (data) => {
    showPopover.value = true
    popData.value = data.info
    console.log('接收数据:', data)
  })

  bus.on('closePopover', (bool) => {
    showPopover.value = !bool
  })
})
</script>

<style scoped>
.monitor-container {
  background: rgba(0, 0, 0, 0.7);
  border-radius: 8px;
  padding: 15px;
  color: #fff;
  height: 100%;
  overflow: auto;
  pointer-events: auto;
}

.header h2 {
  font-size: 18px;
  color: #00d4ff;
  margin-bottom: 15px;
}

.stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.stat-item {
  background: rgba(0, 212, 255, 0.1);
  padding: 10px 15px;
  border-radius: 4px;
  border: 1px solid rgba(0, 212, 255, 0.3);
}

.stat-item.warning {
  background: rgba(255, 77, 77, 0.1);
  border-color: rgba(255, 77, 77, 0.3);
}

.stat-item .label {
  font-size: 12px;
  color: #7ec8e3;
}

.stat-item .value {
  font-size: 24px;
  font-weight: bold;
  display: block;
  margin-top: 5px;
}

.chart-area {
  height: 200px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-placeholder {
  color: #7ec8e3;
}
</style>