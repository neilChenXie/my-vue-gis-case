<template>
  <div class="note-list">
    <h2>笔记列表</h2>
    <div class="notes">
      <NoteItem
        v-for="note in notes"
        :key="note.id"
        :note="note"
      ></NoteItem>
    </div>
    <div v-if="notes.length === 0" class="empty">
      暂无笔记，添加一条吧！
    </div>
  </div>
</template>

<script setup>
/**
 * 第四课练习：NoteList.vue 笔记列表
 *
 * 本组件演示：
 * 1. inject 获取父组件提供的 notes
 * 2. v-for 渲染列表
 */

import { inject } from 'vue'
import NoteItem from './NoteItem.vue'

// 从父组件获取笔记列表
const notes = inject('notes')
</script>

<style scoped>
.note-list {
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

.notes {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.empty {
  text-align: center;
  color: #999;
  padding: 40px;
  font-size: 14px;
}
</style>
