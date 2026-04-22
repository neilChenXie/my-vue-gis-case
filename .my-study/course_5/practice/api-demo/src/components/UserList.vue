<template>
  <div class="user-list">
    <div class="search-bar">
      <input
        v-model="search"
        type="text"
        placeholder="搜索用户名或邮箱..."
      />
      <span class="count">{{ users.length }} 位用户</span>
    </div>

    <div class="grid">
      <div
        v-for="user in users"
        :key="user.id"
        class="user-card"
        :class="{ selected: selectedUser?.id === user.id }"
        @click="$emit('select', user.id)"
      >
        <div class="avatar">{{ user.name.charAt(0) }}</div>
        <div class="info">
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
          <span class="city">{{ user.address?.city }}</span>
        </div>
      </div>
    </div>

    <div v-if="users.length === 0" class="empty">
      未找到匹配的用户
    </div>
  </div>
</template>

<script setup>
/**
 * 第五课练习：UserList.vue 用户列表组件
 *
 * 本组件演示：
 * 1. props 接收用户数据
 * 2. v-for 渲染列表
 * 3. $emit 触发选择事件
 */

import { ref, watch } from 'vue'

const props = defineProps({
  users: {
    type: Array,
    default: () => []
  },
  selectedUser: {
    type: Object,
    default: null
  }
})

defineEmits(['select'])

// 本地搜索（演示，实际应在父组件过滤）
const search = ref('')
</script>

<style scoped>
.user-list {
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.search-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.search-bar input {
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  width: 300px;
  outline: none;
  transition: border-color 0.2s;
}

.search-bar input:focus {
  border-color: #667eea;
}

.count {
  color: #666;
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.user-card:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

.user-card.selected {
  border-color: #667eea;
  background: #f0f4ff;
}

.avatar {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: bold;
  flex-shrink: 0;
}

.info h3 {
  color: #333;
  font-size: 16px;
  margin-bottom: 5px;
}

.info p {
  color: #666;
  font-size: 13px;
  margin-bottom: 5px;
}

.city {
  display: inline-block;
  background: #e0e0e0;
  padding: 3px 10px;
  border-radius: 10px;
  font-size: 12px;
  color: #666;
}

.empty {
  text-align: center;
  color: #999;
  padding: 40px;
}
</style>
