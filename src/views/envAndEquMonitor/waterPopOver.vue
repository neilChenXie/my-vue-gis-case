<template>
  <div class="waterPopOver" id="waterPopOver">
    <dv-border-box-11
      class="box"
      title="水位监测设备"
      :titleWidth="120"
      :color="['#4BF1F2', 'rgba(0, 0, 0, 0.5)']"
      backgroundColor="rgba(70, 92, 121, 0.7)"
    >
      <div>设备状态：</div>
      <div>实时水位：</div>
    </dv-border-box-11>
  </div>
</template>

<script setup>
import IconText from '../components/icon-text.vue'
</script>

<style scoped>
.waterPopOver {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 300px;
  height: 200px;
  z-index: 50;
  box-sizing: border-box;
  pointer-events: auto;
}

:deep(.dv-border-box-11) {
  pointer-events: none;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  color: #fff;
}

:deep(.dv-border-box-11 text) {
  font-size: 14px;
  padding: 0 10px;
  fill: #4bf1f2 !important;
}

:deep(.dv-border-box-11 polygon:nth-child(6)),
:deep(.dv-border-box-11 polygon:nth-child(7)),
:deep(.dv-border-box-11 polygon:nth-child(8)),
:deep(.dv-border-box-11 polygon:nth-child(9)),
:deep(.dv-border-box-11 polygon:nth-child(10)),
:deep(.dv-border-box-11 polygon:nth-child(11)),
:deep(.dv-border-box-11 polygon:nth-child(12)) {
  display: none !important;
}
</style>
