<template>
  <div class="popover" :class="{ warning: isWarning }">
    <div class="popover-header">
      <h3>监测点信息</h3>
      <button @click="close">×</button>
    </div>
    <div class="popover-body">
      <div class="info-row">
        <span class="label">桩号：</span>
        <span class="value">{{ data.pointName || 'A001' }}</span>
      </div>
      <div class="info-row">
        <span class="label">类型：</span>
        <span class="value">{{ data.pointType || '钢管桩' }}</span>
      </div>
      <div class="info-row">
        <span class="label">状态：</span>
        <span class="value" :class="statusClass">{{ data.status || '正常' }}</span>
      </div>
      <div class="info-row">
        <span class="label">监测值：</span>
        <span class="value">{{ data.monitorNumber || '12.5' }}</span>
      </div>
      <div class="info-row">
        <span class="label">参考值：</span>
        <span class="value">{{ data.normalNumber || '15.0' }}</span>
      </div>
      <div class="info-row">
        <span class="label">时间：</span>
        <span class="value">{{ data.monitorTime || '2024-01-15 10:30:00' }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  },
  ifWarning: {
    type: Boolean,
    default: false
  }
})

const bus = inject('bus')
const isWarning = ref(props.ifWarning)

const statusClass = computed(() => {
  const status = props.data.status || '正常'
  if (status === '预警') return 'status-warning'
  if (status === '严重') return 'status-critical'
  return ''
})

const close = () => {
  bus.emit('closePopover', true)
}
</script>

<style scoped>
.popover {
  background: rgba(0, 40, 80, 0.95);
  border: 2px solid #00d4ff;
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}

.popover.warning {
  border-color: #ff4d4d;
  box-shadow: 0 0 20px rgba(255, 77, 77, 0.3);
}

.popover-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(0, 212, 255, 0.3);
}

.popover-header h3 {
  color: #00d4ff;
  margin: 0;
}

.popover-header button {
  background: none;
  border: none;
  color: #7ec8e3;
  font-size: 24px;
  cursor: pointer;
}

.popover-header button:hover {
  color: #fff;
}

.info-row {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info-row .label {
  width: 80px;
  color: #7ec8e3;
}

.info-row .value {
  flex: 1;
  color: #fff;
}

.status-warning {
  color: #ffcc00 !important;
}

.status-critical {
  color: #ff4d4d !important;
}
</style>