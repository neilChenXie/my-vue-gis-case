<template>
  <div class="user-detail" v-if="user">
    <button class="back-btn" @click="goBack">← 返回列表</button>

    <div class="detail-card">
      <div class="avatar-large">{{ user.name.charAt(0) }}</div>
      <h2>{{ user.name }}</h2>
      <p class="email">{{ user.email }}</p>
    </div>

    <div class="info-grid">
      <div class="info-item">
        <label>用户ID</label>
        <span>{{ user.id }}</span>
      </div>
      <div class="info-item">
        <label>电话</label>
        <span>{{ user.phone }}</span>
      </div>
      <div class="info-item">
        <label>用户名</label>
        <span>{{ user.username }}</span>
      </div>
      <div class="info-item">
        <label>城市</label>
        <span>{{ user.city }}</span>
      </div>
    </div>

    <div class="route-info">
      <h3>路由信息</h3>
      <p><strong>path:</strong> {{ route.path }}</p>
      <p><strong>params.id:</strong> {{ route.params.id }}</p>
    </div>
  </div>
</template>

<script setup>
/**
 * 第三课练习：UserDetail.vue 用户详情
 *
 * 本组件演示：
 * 1. useRoute 获取动态路由参数
 * 2. route.params.id 获取URL参数
 */

import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 模拟用户数据（实际项目中应从API获取）
const userData = {
  1: { id: 1, name: '张三', username: 'zhangsan', email: 'zhangsan@example.com', phone: '13800138001', city: '北京' },
  2: { id: 2, name: '李四', username: 'lisi', email: 'lisi@example.com', phone: '13800138002', city: '上海' },
  3: { id: 3, name: '王五', username: 'wangwu', email: 'wangwu@example.com', phone: '13800138003', city: '广州' },
  4: { id: 4, name: '赵六', username: 'zhaoliu', email: 'zhaoliu@example.com', phone: '13800138004', city: '深圳' },
  5: { id: 5, name: '钱七', username: 'qianqi', email: 'qianqi@example.com', phone: '13800138005', city: '杭州' }
}

// 根据路由参数获取用户
const user = ref(userData[route.params.id] || null)

const goBack = () => {
  router.push('/users')
}
</script>

<style scoped>
.user-detail {
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.back-btn {
  background: #f5f5f5;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  margin-bottom: 20px;
  transition: all 0.2s;
}

.back-btn:hover {
  background: #e0e0e0;
}

.detail-card {
  text-align: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  margin-bottom: 30px;
}

.avatar-large {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: bold;
  margin: 0 auto 15px;
}

.detail-card h2 {
  margin-bottom: 5px;
}

.detail-card .email {
  opacity: 0.9;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.info-item {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
}

.info-item label {
  display: block;
  color: #666;
  font-size: 13px;
  margin-bottom: 8px;
}

.info-item span {
  color: #333;
  font-size: 16px;
  font-weight: 500;
}

.route-info {
  background: #f0f4ff;
  padding: 20px;
  border-radius: 12px;
}

.route-info h3 {
  color: #667eea;
  font-size: 14px;
  margin-bottom: 10px;
}

.route-info p {
  color: #333;
  font-size: 13px;
  margin-bottom: 5px;
  font-family: monospace;
}
</style>
