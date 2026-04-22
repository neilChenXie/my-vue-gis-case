<template>
  <header class="header">
    <h1>📝 记事本</h1>
    <div class="stats">
      <span class="count">{{ count }}</span> 条笔记
    </div>
  </header>
</template>

<script setup>
/**
 * 第四课练习：Header.vue 顶部组件
 *
 * 本组件演示：
 * 1. 通过 props 接收父组件数据
 * 2. 监听事件总线更新显示
 */

defineProps({
  count: {
    type: Number,
    default: 0
  }
})
</script>

<style scoped>
.header {
  background: white;
  padding: 25px 30px;
  border-radius: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

h1 {
  color: #333;
  font-size: 24px;
}

.stats {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
}

.count {
  font-weight: bold;
  font-size: 18px;
}
</style>
