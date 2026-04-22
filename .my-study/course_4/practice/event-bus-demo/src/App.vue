<template>
  <div class="app">
    <Header :count="noteCount"></Header>
    <main class="main">
      <InputPanel></InputPanel>
      <NoteList></NoteList>
    </main>
  </div>
</template>

<script setup>
/**
 * 第四课练习：App.vue 记事本应用
 *
 * 本组件演示：
 * 1. provide 提供事件总线和状态
 * 2. 监听事件总线的事件
 */

import { ref, computed, provide, onMounted, onBeforeUnmount } from 'vue'
import eventBus from './utils/bus.js'
import Header from './components/Header.vue'
import InputPanel from './components/InputPanel.vue'
import NoteList from './components/NoteList.vue'

// 笔记列表数据
const notes = ref([
  { id: 1, title: '学习Vue3', content: '掌握Composition API', completed: false },
  { id: 2, title: '阅读项目源码', content: '理解项目架构', completed: true }
])

// 计算属性：笔记数量
const noteCount = computed(() => notes.value.length)

// provide 提供事件总线和笔记数据
provide('eventBus', eventBus)
provide('notes', notes)

// 监听添加笔记事件
const handleAddNote = (newNote) => {
  notes.value.unshift(newNote)
  console.log('[App] 添加笔记：', newNote.title)
}

// 监听删除笔记事件
const handleDeleteNote = (noteId) => {
  const index = notes.value.findIndex(n => n.id === noteId)
  if (index > -1) {
    const deleted = notes.value.splice(index, 1)[0]
    console.log('[App] 删除笔记：', deleted.title)
  }
}

onMounted(() => {
  eventBus.on('addNote', handleAddNote)
  eventBus.on('deleteNote', handleDeleteNote)
  console.log('[App] 事件监听已注册')
})

onBeforeUnmount(() => {
  eventBus.off('addNote', handleAddNote)
  eventBus.off('deleteNote', handleDeleteNote)
})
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
}

.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
