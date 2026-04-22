<template>
  <div class="input-panel">
    <h2>添加新笔记</h2>
    <div class="form">
      <input
        v-model="title"
        type="text"
        placeholder="笔记标题..."
        class="input-title"
      />
      <textarea
        v-model="content"
        placeholder="笔记内容..."
        class="input-content"
      ></textarea>
      <button @click="addNote" :disabled="!title.trim()">添加笔记</button>
    </div>
  </div>
</template>

<script setup>
/**
 * 第四课练习：InputPanel.vue 输入面板
 *
 * 本组件演示：
 * 1. inject 获取事件总线
 * 2. emit 发送事件
 */

import { ref, inject } from 'vue'

const title = ref('')
const content = ref('')
const eventBus = inject('eventBus')

const addNote = () => {
  if (!title.value.trim()) return

  // 通过事件总线发送添加笔记事件
  eventBus.emit('addNote', {
    id: Date.now(),
    title: title.value.trim(),
    content: content.value.trim(),
    completed: false
  })

  // 清空输入框
  title.value = ''
  content.value = ''
}
</script>

<style scoped>
.input-panel {
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #333;
  font-size: 18px;
  margin-bottom: 20px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.input-title,
.input-content {
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
}

.input-title:focus,
.input-content:focus {
  border-color: #667eea;
}

.input-content {
  min-height: 80px;
  resize: vertical;
}

button {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
