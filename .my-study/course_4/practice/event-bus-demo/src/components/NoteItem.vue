<template>
  <div class="note-item" :class="{ completed: note.completed }">
    <div class="note-content" @click="toggleComplete">
      <div class="checkbox">
        {{ note.completed ? '✓' : '○' }}
      </div>
      <div class="text">
        <h3>{{ note.title }}</h3>
        <p>{{ note.content || '无内容' }}</p>
      </div>
    </div>
    <button class="delete-btn" @click.stop="handleDelete">删除</button>
  </div>
</template>

<script setup>
/**
 * 第四课练习：NoteItem.vue 笔记项
 *
 * 本组件演示：
 * 1. defineProps 接收单个笔记对象
 * 2. inject 获取事件总线
 * 3. emit 发送删除事件
 */

import { inject } from 'vue'

const props = defineProps({
  note: {
    type: Object,
    required: true
  }
})

const eventBus = inject('eventBus')

const toggleComplete = () => {
  props.note.completed = !props.note.completed
  console.log('[NoteItem] 切换状态：', props.note.title, '->', props.note.completed)
}

const handleDelete = () => {
  // 通过事件总线发送删除事件
  eventBus.emit('deleteNote', props.note.id)
}
</script>

<style scoped>
.note-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 12px;
  transition: all 0.2s;
}

.note-item:hover {
  background: #f0f0f0;
}

.note-item.completed {
  background: #f0f9f0;
}

.note-item.completed .text h3 {
  text-decoration: line-through;
  color: #999;
}

.note-content {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
  cursor: pointer;
}

.checkbox {
  width: 28px;
  height: 28px;
  border: 2px solid #667eea;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #667eea;
  flex-shrink: 0;
}

.completed .checkbox {
  background: #667eea;
  color: white;
}

.text h3 {
  color: #333;
  font-size: 16px;
  margin-bottom: 5px;
}

.text p {
  color: #666;
  font-size: 13px;
}

.delete-btn {
  padding: 8px 16px;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: #ff7875;
  transform: scale(1.05);
}
</style>
