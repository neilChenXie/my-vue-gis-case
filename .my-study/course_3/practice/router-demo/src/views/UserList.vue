<template>
  <div class="user-list">
    <h1>用户列表</h1>
    <p class="subtitle">点击用户查看详情</p>

    <div class="user-grid">
      <div
        v-for="user in users"
        :key="user.id"
        class="user-card"
        @click="goToDetail(user.id)"
      >
        <div class="avatar">{{ user.name.charAt(0) }}</div>
        <div class="user-info">
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
        </div>
        <div class="arrow">→</div>
      </div>
    </div>

    <!-- 嵌套路由视图 -->
    <div class="detail-view">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
/**
 * 第三课练习：UserList.vue 用户列表
 *
 * 本组件演示：
 * 1. 嵌套路由的使用
 * 2. 编程式导航传递参数
 * 3. route.params 获取参数
 */

import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 模拟用户数据
const users = ref([
  { id: 1, name: '张三', email: 'zhangsan@example.com', phone: '13800138001' },
  { id: 2, name: '李四', email: 'lisi@example.com', phone: '13800138002' },
  { id: 3, name: '王五', email: 'wangwu@example.com', phone: '13800138003' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', phone: '13800138004' },
  { id: 5, name: '钱七', email: 'qianqi@example.com', phone: '13800138005' }
])

const goToDetail = (id) => {
  // 跳转到用户详情页（嵌套路由）
  router.push(`/users/${id}`)
}
</script>

<style scoped>
.user-list h1 {
  color: #333;
  margin-bottom: 10px;
}

.subtitle {
  color: #666;
  margin-bottom: 30px;
}

.user-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.user-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.user-card:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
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

.user-info {
  flex: 1;
}

.user-info h3 {
  color: #333;
  font-size: 16px;
  margin-bottom: 5px;
}

.user-info p {
  color: #666;
  font-size: 13px;
}

.arrow {
  color: #667eea;
  font-size: 20px;
}

.detail-view {
  margin-top: 20px;
}
</style>
