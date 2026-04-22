<template>
  <div class="app">
    <header class="header">
      <h1>👥 用户管理系统</h1>
    </header>

    <main class="main">
      <!-- 加载状态 -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <span>加载中...</span>
      </div>

      <!-- 错误提示 -->
      <div v-if="error" class="error">
        <p>{{ error }}</p>
        <button @click="loadUsers">重试</button>
      </div>

      <!-- 用户列表 -->
      <UserList
        v-if="!loading && !error"
        :users="filteredUsers"
        :selectedUser="selectedUser"
        @select="selectUser"
      ></UserList>

      <!-- 用户详情 -->
      <UserDetail
        v-if="selectedUser"
        :user="selectedUser"
        @close="selectedUser = null"
      ></UserDetail>
    </main>
  </div>
</template>

<script setup>
/**
 * 第五课练习：App.vue 用户管理应用
 *
 * 本组件演示：
 * 1. 调用 JSONPlaceholder API
 * 2. 并发请求获取数据
 * 3. 加载状态和错误处理
 */

import { ref, computed, onMounted } from 'vue'
import http from './utils/http.js'
import UserList from './components/UserList.vue'
import UserDetail from './components/UserDetail.vue'

// 数据状态
const users = ref([])
const selectedUser = ref(null)
const loading = ref(false)
const error = ref(null)
const searchQuery = ref('')

// 计算属性：过滤后的用户
const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value
  const query = searchQuery.value.toLowerCase()
  return users.value.filter(user =>
    user.name.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  )
})

// 选择用户
const selectUser = async (userId) => {
  try {
    loading.value = true
    // 调用 API 获取用户详情
    const user = await http.get(`/users/${userId}`)
    selectedUser.value = user
  } catch (err) {
    error.value = '获取用户详情失败'
    console.error(err)
  } finally {
    loading.value = false
  }
}

// 加载用户列表
const loadUsers = async () => {
  try {
    loading.value = true
    error.value = null

    // 使用 Promise.all 并发请求（演示用，实际只需一个请求）
    const [usersData] = await Promise.all([
      http.get('/users')
    ])

    users.value = usersData
  } catch (err) {
    error.value = '获取用户列表失败，请检查网络'
    console.error(err)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadUsers()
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
  background: #f5f5f5;
  min-height: 100vh;
}

.app {
  min-height: 100vh;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header h1 {
  color: white;
  font-size: 22px;
  max-width: 1200px;
  margin: 0 auto;
}

.main {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f0f0f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading span {
  color: #666;
  font-size: 14px;
}

.error {
  background: #fff2f0;
  border: 1px solid #ffccc7;
  padding: 30px;
  border-radius: 16px;
  text-align: center;
}

.error p {
  color: #ff4d4f;
  margin-bottom: 15px;
}

.error button {
  padding: 10px 24px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.error button:hover {
  background: #5a71d4;
}
</style>
