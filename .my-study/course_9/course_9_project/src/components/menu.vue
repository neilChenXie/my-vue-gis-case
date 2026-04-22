<template>
  <div class="menu">
    <h3>监测区域</h3>
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-item"
      :class="{ active: activeId === item.id }"
      @click="handleClick(item.id)"
    >
      <span class="icon">{{ item.icon }}</span>
      <span class="text">{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const bus = inject('bus')
const activeId = ref(1)

const menuItems = [
  { id: 1, name: '区域一', icon: '📍' },
  { id: 2, name: '区域二', icon: '📍' },
  { id: 3, name: '区域三', icon: '📍' }
]

const handleClick = (id) => {
  activeId.value = id
  bus.emit('lastPoint', id)
}
</script>

<style scoped>
.menu {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  padding: 15px;
  border-radius: 8px;
  border: 1px solid rgba(0, 212, 255, 0.3);
  z-index: 3;
}

.menu h3 {
  color: #00d4ff;
  margin-bottom: 15px;
  font-size: 14px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 10px;
  margin: 5px 0;
  color: #fff;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s;
}

.menu-item:hover {
  background: rgba(0, 212, 255, 0.2);
}

.menu-item.active {
  background: rgba(0, 212, 255, 0.3);
  border-left: 3px solid #00d4ff;
}

.icon {
  margin-right: 10px;
}
</style>