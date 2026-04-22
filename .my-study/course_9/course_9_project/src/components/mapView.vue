<template>
  <div class="map-container" ref="mapRef">
    <div class="map-grid">
      <div
        v-for="(point, index) in points"
        :key="index"
        class="marker"
        :class="{ warning: point.isWarning }"
        :style="{ left: point.x + 'px', top: point.y + 'px' }"
        @click="handleMarkerClick(point)"
      >
        {{ point.id }}
      </div>
    </div>
    <div class="highlight-area" :style="highlightStyle" v-if="showHighlight"></div>
    <div class="controls">
      <button @click="toggleHighlight">
        {{ showHighlight ? '隐藏' : '显示' }}高亮区域
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'

const bus = inject('bus')
const http = inject('http')

const mapRef = ref(null)
const showHighlight = ref(true)
const highlightStyle = ref({
  left: '100px',
  top: '80px',
  width: '200px',
  height: '150px'
})

// 模拟监测点数据
const points = ref([
  { id: 1, x: 120, y: 100, isWarning: false, name: '监测点A' },
  { id: 2, x: 200, y: 150, isWarning: true, name: '监测点B' },
  { id: 3, x: 280, y: 120, isWarning: false, name: '监测点C' },
  { id: 4, x: 350, y: 180, isWarning: false, name: '监测点D' },
  { id: 5, x: 420, y: 140, isWarning: true, name: '监测点E' },
  { id: 6, x: 150, y: 220, isWarning: false, name: '监测点F' },
  { id: 7, x: 300, y: 250, isWarning: false, name: '监测点G' },
  { id: 8, x: 400, y: 280, isWarning: false, name: '监测点H' }
])

// 区域配置
const areas = {
  1: { left: '80px', top: '60px', width: '180px', height: '120px' },
  2: { left: '300px', top: '100px', width: '200px', height: '180px' }
}

const handleMarkerClick = (point) => {
  console.log('点击了监测点:', point.name)
  bus.emit('closePopover', false)

  http.get('/port/getPointInfo', { params: { pointId: point.id } })
    .then((res) => {
      bus.emit('getPointInfo', {
        info: res.data,
        ifWarning: point.isWarning
      })
    })
}

const toggleHighlight = () => {
  showHighlight.value = !showHighlight.value
}

// 监听区域切换事件
onMounted(() => {
  bus.on('lastPoint', (value) => {
    console.log('地图收到区域切换:', value)
    if (areas[value]) {
      highlightStyle.value = { ...areas[value] }
    }
  })
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #1a3a5c 0%, #0d1f33 100%);
  position: relative;
  overflow: hidden;
}

.map-grid {
  position: absolute;
  inset: 0;
}

.marker {
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(0, 255, 136, 0.8);
  border: 2px solid #00ff88;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
}

.marker:hover {
  transform: scale(1.2);
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.8);
}

.marker.warning {
  background: rgba(255, 77, 77, 0.8);
  border-color: #ff4d4d;
  box-shadow: 0 0 10px rgba(255, 77, 77, 0.5);
}

.highlight-area {
  position: absolute;
  border: 3px solid #ffcc00;
  background: rgba(255, 204, 0, 0.1);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.controls {
  position: absolute;
  bottom: 20px;
  left: 20px;
}

.controls button {
  padding: 8px 16px;
  background: rgba(0, 212, 255, 0.2);
  border: 1px solid #00d4ff;
  color: #00d4ff;
  border-radius: 4px;
  cursor: pointer;
}

.controls button:hover {
  background: rgba(0, 212, 255, 0.4);
}
</style>