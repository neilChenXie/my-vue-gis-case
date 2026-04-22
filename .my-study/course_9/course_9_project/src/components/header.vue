<template>
  <div class="header">
    <h1>港口堆场管理系统</h1>
    <div class="time">{{ currentTime }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const currentTime = ref('')
let timer = null

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN')
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.header {
  height: 60px;
  background: linear-gradient(90deg, #0f3460 0%, #1a1a2e 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  color: #fff;
  z-index: 3;
  position: relative;
}

.header h1 {
  font-size: 24px;
  font-weight: 600;
  background: linear-gradient(90deg, #00d4ff, #00ff88);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.time {
  font-size: 14px;
  color: #7ec8e3;
}
</style>