<template>
  <div class="todo-item" :class="{ completed: task.completed }">
    <!-- 任务名称，点击可切换完成状态 -->
    <div class="task-content" @click="toggleComplete">
      <span class="checkbox">
        {{ task.completed ? '✓' : '○' }}
      </span>
      <span class="task-name">{{ task.name }}</span>
    </div>

    <!-- 删除按钮 -->
    <button class="delete-btn" @click.stop="handleDelete">删除</button>
  </div>
</template>

<script setup>
/**
 * 第二课练习：TodoItem 子组件
 *
 * 本组件演示：
 * 1. defineProps 接收父组件传递的任务数据
 * 2. defineEmits 向父组件发送删除事件
 */

/// ==================== Props 定义 ====================
const props = defineProps({
  task: {
    type: Object,        // 任务对象
    required: true       // 必填
  }
})

/// ==================== Emit 定义 ====================
const emit = defineEmits(['delete', 'toggle'])

// ==================== 方法 ====================
// 删除任务：向父组件发送删除事件
const handleDelete = () => {
  emit('delete', props.task.id)
}

// 切换完成状态：向父组件发送切换事件
const toggleComplete = () => {
  emit('toggle', props.task.id)
}
</script>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: white;
  border-bottom: 1px solid #eee;
  transition: all 0.2s;
}

.todo-item:hover {
  background: #f9f9f9;
}

.todo-item.completed {
  background: #f0f9f0;
}

.todo-item.completed .task-name {
  text-decoration: line-through;
  color: #999;
}

.task-content {
  display: flex;
  align-items: center;
  cursor: pointer;
  flex: 1;
}

.checkbox {
  width: 24px;
  height: 24px;
  border: 2px solid #667eea;
  border-radius: 50%;
  margin-right: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #667eea;
  transition: all 0.2s;
}

.completed .checkbox {
  background: #667eea;
  color: white;
}

.task-name {
  font-size: 16px;
  color: #333;
}

.delete-btn {
  padding: 8px 16px;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: #ff7875;
  transform: scale(1.05);
}
</style>
