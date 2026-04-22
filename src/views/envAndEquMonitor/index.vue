<template>
  <div class="envAndEquMonitor">
    <div class="eachartBox">
      <eemEachart></eemEachart>
    </div>
    <waterPopOver v-if="ifWaterPopOver"></waterPopOver>
    <wrjPopOver v-if="ifwrjPopOver"></wrjPopOver>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import eemEachart from './eemEchart.vue'
import waterPopOver from './waterPopOver.vue'
import wrjPopOver from './wrjPopOver.vue'

const ifWaterPopOver = ref(true)
const ifwrjPopOver = ref(true)
</script>

<style scoped>
.envAndEquMonitor {
  position: absolute;
  height: 100%;
  right: 0;
  width: 100%;
  z-index: 22;
  pointer-events: none;
}

.eachartBox {
  position: absolute;
  height: 100%;
  right: 0;
}
</style>
