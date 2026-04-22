<template>
  <div class="todo-app">
    <h1>Vue 3 TodoList 练习</h1>

    <!-- 任务列表 -->
    <div class="todo-list">
      <TodoItem
        v-for="task in taskList"
        :key="task.id"
        :task="task"
        @delete="handleDelete"
        @toggle="handleToggle"
      />
    </div>

    <!-- 空状态提示 -->
    <div v-if="taskList.length === 0" class="empty-state">
      暂无任务，请添加新任务
    </div>

    <!-- 统计信息 -->
    <div class="stats">
      <span>总数：{{ totalCount }}</span>
      <span>已完成：{{ completedCount }}</span>
      <span>未完成：{{ uncompletedCount }}</span>
    </div>

    <!-- 添加任务 -->
    <div class="add-task">
      <input
        v-model="newTaskName"
        type="text"
        placeholder="输入新任务..."
        @keyup.enter="addTask"
      />
      <button @click="addTask">添加</button>
    </div>
  </div>
</template>

<script setup>
/**
 * 第二课练习：App 父组件
 *
 * 本组件演示：
 * 1. reactive() 管理任务列表数据
 * 2. 向子组件传递 props
 * 3. 监听子组件的 emit 事件
 */

import { ref, reactive, computed, onMounted } from 'vue'
import TodoItem from './components/TodoItem.vue'

// ==================== 数据定义 ====================
// 新任务输入
const newTaskName = ref('')

// 任务列表（使用 reactive）
const taskList = reactive([
  { id: 1, name: '完成Vue3学习', completed: true },
  { id: 2, name: '完成组件化开发练习', completed: false },
  { id: 3, name: '阅读项目源码', completed: false }
])

// ==================== 计算属性 ====================
const totalCount = computed(() => taskList.length)
const completedCount = computed(() => taskList.filter(t => t.completed).length)
const uncompletedCount = computed(() => taskList.filter(t => !t.completed).length)

// ==================== 生命周期 ====================
onMounted(() => {
  console.log('[App] 组件挂载，初始任务列表：', taskList)
})

// ==================== 方法 ====================
// 添加任务
const addTask = () => {
  const name = newTaskName.value.trim()
  if (!name) return

  taskList.push({
    id: Date.now(),
    name,
    completed: false
  })
  newTaskName.value = ''
  console.log('[App] 添加了新任务：', name)
}

// 删除任务
const handleDelete = (id) => {
  const index = taskList.findIndex(t => t.id === id)
  if (index > -1) {
    const deleted = taskList.splice(index, 1)[0]
    console.log('[App] 删除了任务：', deleted.name)
  }
}

// 切换完成状态
const handleToggle = (id) => {
  const task = taskList.find(t => t.id === id)
  if (task) {
    task.completed = !task.completed
    console.log('[App] 切换任务状态：', task.name, '->', task.completed)
  }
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
  background: #f5f5f5;
  min-height: 100vh;
  padding: 40px 20px;
}

.todo-app {
  max-width: 500px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

h1 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 25px;
  font-size: 22px;
}

.todo-list {
  max-height: 400px;
  overflow-y: auto;
}

.empty-state {
  padding: 40px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.stats {
  display: flex;
  justify-content: space-around;
  padding: 15px;
  background: #f9f9f9;
  border-top: 1px solid #eee;
  font-size: 14px;
  color: #666;
}

.stats span {
  padding: 5px 10px;
  background: white;
  border-radius: 20px;
  border: 1px solid #ddd;
}

.add-task {
  display: flex;
  padding: 20px;
  gap: 10px;
  border-top: 1px solid #eee;
}

.add-task input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.add-task input:focus {
  border-color: #667eea;
}

.add-task button {
  padding: 12px 24px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-task button:hover {
  background: #5a71d4;
  transform: translateY(-1px);
}
</style>
