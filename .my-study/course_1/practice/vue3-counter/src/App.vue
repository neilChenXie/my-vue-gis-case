<template>
  <div class="counter-app">
    <h1>Vue 3 计数器</h1>

    <!-- 数字显示 -->
    <div class="display">
      <span class="label">当前数值：</span>
      <span class="value">{{ count }}</span>
    </div>

    <!-- 加减按钮 -->
    <div class="buttons">
      <button @click="decrement">-</button>
      <button @click="increment">+</button>
    </div>

    <!-- 自定义数值输入 -->
    <div class="input-group">
      <label>
        <span>自定义数值：</span>
        <input
          type="number"
          v-model.number="inputValue"
          @change="setCount"
        />
      </label>
    </div>

    <!-- 计算属性显示 -->
    <div class="computed-display">
      <span class="label">当前数值的两倍：</span>
      <span class="value double">{{ doubleCount }}</span>
    </div>

    <!-- 提示信息 -->
    <p class="hint">打开控制台查看数值变化日志</p>
  </div>
</template>

<script setup>
/**
 * 第一课练习：Vue 3 计数器
 *
 * 本练习涵盖：
 * 1. ref() - 创建响应式变量
 * 2. computed() - 创建计算属性
 * 3. watch() - 监听数据变化
 * 4. onMounted() - 生命周期钩子
 */

import { ref, computed, watch, onMounted } from 'vue'

// ==================== 1. ref() 响应式变量 ====================
// ref() 用于基本类型数据，创建时需要 .value 访问
const count = ref(0)
const inputValue = ref(0)

// ==================== 2. computed() 计算属性 ====================
// computed() 基于响应式数据创建计算属性，自动追踪依赖
const doubleCount = computed(() => {
  return count.value * 2
})

// ==================== 3. watch() 监听器 ====================
// watch() 监听响应式数据变化，参数为：新值、旧值
watch(count, (newValue, oldValue) => {
  console.log(`[watch] count 从 ${oldValue} 变成了 ${newValue}`)
})

// ==================== 4. onMounted() 生命周期 ====================
// onMounted() 在组件挂载完成后执行
onMounted(() => {
  console.log('[onMounted] 计数器组件已挂载，初始值为：', count.value)
})

// ==================== 方法 ====================
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const setCount = () => {
  count.value = inputValue.value
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.counter-app {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
  min-width: 350px;
}

h1 {
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
}

.display,
.computed-display {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.label {
  color: #666;
  font-size: 14px;
}

.value {
  font-size: 48px;
  font-weight: bold;
  color: #667eea;
  display: block;
  margin-top: 10px;
}

.value.double {
  font-size: 36px;
  color: #764ba2;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.buttons button {
  width: 60px;
  height: 60px;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s;
  background: #667eea;
  color: white;
}

.buttons button:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.buttons button:active {
  transform: scale(0.95);
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #666;
}

.input-group input {
  padding: 8px 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  width: 120px;
  outline: none;
  transition: border-color 0.2s;
}

.input-group input:focus {
  border-color: #667eea;
}

.hint {
  color: #999;
  font-size: 12px;
  margin-top: 20px;
}
</style>
