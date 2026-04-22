<template>
  <div class="electric-panel" :class="bgClass">
    <div class="panel" :style="{ transform: `rotate(${rotate}deg)` }">
      <div class="remainder" :style="{ width: quantity + '%' }"></div>
    </div>
    <div
      v-show="showText"
      :style="{ marginLeft: (parseFloat(rotate) ? 0 : '10') + 'px' }"
      class="text"
    >
      {{ quantity }}%
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  quantity: {
    type: Number,
    default: 0
  },
  showText: {
    type: Boolean,
    default: true
  },
  rotate: {
    type: String,
    default: '0'
  }
})

const bgClass = computed(() => {
  if (props.quantity >= 50) {
    return 'success'
  } else {
    return 'danger'
  }
})
</script>

<style scoped>
.electric-panel {
  display: flex;
  justify-content: center;
  align-items: center;
}

.electric-panel .panel {
  box-sizing: border-box;
  width: 30px;
  height: 14px;
  position: relative;
  border: 2px solid #ccc;
  padding: 1px;
  border-radius: 3px;
}

.electric-panel::before {
  content: '';
  border-radius: 0 1px 1px 0;
  height: 6px;
  background: #ccc;
  width: 4px;
  position: absolute;
  top: 50%;
  right: -4px;
  transform: translateY(-50%);
}

.electric-panel .remainder {
  border-radius: 1px;
  position: relative;
  height: 100%;
  width: 0%;
  left: 0;
  top: 0;
  background: #fff;
}

.electric-panel .text {
  text-align: left;
  width: 42px;
  color: #fff;
}

.electric-panel.success {
  color: #34a94d;
}

.electric-panel.danger {
  color: #fa3220;
}
</style>
