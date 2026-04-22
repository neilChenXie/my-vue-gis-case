<template>
  <div class="sspDistanceMonitor">
    <div class="selectArr">
      <el-select
        v-model="selectValue"
        placeholder="选择钢管桩监测结构段："
        @change="handleSelectChange"
      >
        <el-option
          v-for="item in selectOptions"
          :key="item.id"
          :label="item.name"
          :value="item.measAreaId"
        >
        </el-option>
      </el-select>
    </div>
    <div class="eachartBox">
      <div class="expandBox" @click="toggle">
        <i v-if="isExpanded" class="el-icon-arrow-right"></i>
        <i v-else class="el-icon-arrow-left"></i>
      </div>
      <sspEachart v-if="isExpanded" :selectOptions="selectOptions"></sspEachart>
    </div>
    <popOver v-if="ifPopOver" :popObj="popObj" :ifWarning="ifWarning"></popOver>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import sspEachart from './sspEchart.vue'
import popOver from './popOver.vue'

const bus = inject('bus')
const http = inject('http')

const selectOptions = ref([])
const selectValue = ref('')
const ifPopOver = ref(false)
const popObj = ref({})
const ifWarning = ref(true)
const isExpanded = ref(true)

onMounted(() => {
  getAreas()

  bus.on('getPointInfo', (data) => {
    ifPopOver.value = true
    console.log('create receive data: ', data)
    popObj.value = data.info
    ifWarning.value = data.ifWarning
  })

  bus.on('closePopover', (bool) => {
    ifPopOver.value = bool
  })
})

const getAreas = () => {
  http.get('/port/meas/areas').then((res) => {
    console.log('selectOptions', res)
    selectOptions.value = res.data
  })
}

const handleSelectChange = (value) => {
  console.log('value', value)
  bus.emit('lastPoint', value)
}

const toggle = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<style scoped>
.sspDistanceMonitor {
  position: absolute;
  height: 100%;
  right: 0;
  width: 100%;
  z-index: 22;
  pointer-events: none;
}

.selectArr {
  position: absolute;
  right: 650px;
  top: 0;
  min-width: auto !important;
  min-width: 180px !important;
  z-index: 23;
  pointer-events: all;
}

.eachartBox {
  position: absolute;
  height: 100%;
  right: 0;
}

.eachartBox .expandBox {
  pointer-events: all;
  position: absolute;
  top: 50%;
  left: -30px;
  transform: translateY(-50%);
  background-color: rgba(70, 92, 121, 0.9);
}

.eachartBox .expandBox i {
  font-size: 20px;
  color: #fff;
  padding: 30px 5px;
}

:deep(.selectArr .el-input__inner),
.selectArr .el-input__inner:hover,
.selectArr .el-input__inner:after {
  background-color: #273751 !important;
  border: 1px solid #7be7e7 !important;
  color: #fff;
}

.selectArr .el-select-dropdown__item {
  background-color: #03192b;
  color: #fff;
}

.selectArr .el-select-dropdown__item.hover,
.selectArr .el-select-dropdown__item:hover {
  color: #0a81ff;
}

.selectArr .el-select-dropdown__list {
  padding: 0;
  border: 1px solid #01e6f4;
}

.selectArr .el-popper[x-placement^='bottom'] .popper__arrow,
.selectArr .el-popper[x-placement^='bottom'] .popper__arrow::after {
  border-bottom-color: #01e6f4;
}

.selectArr .el-select-dropdown {
  border: none;
}
</style>
