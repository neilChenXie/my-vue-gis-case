<template>
  <div class="home">
    <h1>欢迎来到路由练习</h1>
    <p class="subtitle">这是一个 Vue Router 4 的演示项目</p>

    <div class="cards">
      <div class="card">
        <div class="icon">🏠</div>
        <h3>首页</h3>
        <p>展示欢迎信息</p>
      </div>
      <div class="card" @click="goToUsers">
        <div class="icon">👥</div>
        <h3>用户列表</h3>
        <p>点击跳转查看用户</p>
      </div>
      <div class="card">
        <div class="icon">🔗</div>
        <h3>嵌套路由</h3>
        <p>支持用户详情嵌套</p>
      </div>
    </div>

    <div class="info">
      <h2>当前路由信息</h2>
      <p><strong>路径：</strong>{{ route.path }}</p>
      <p><strong>名称：</strong>{{ route.name }}</p>
      <p><strong>参数：</strong>{{ JSON.stringify(route.params) }}</p>
    </div>
  </div>
</template>

<script setup>
/**
 * 第三课练习：Home.vue 首页
 *
 * 本组件演示：
 * 1. useRoute 获取路由信息
 * 2. useRouter 编程式导航
 */

import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const goToUsers = () => {
  router.push('/users')
}
</script>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #333;
  font-size: 32px;
  margin-bottom: 10px;
}

.subtitle {
  color: #666;
  font-size: 18px;
  margin-bottom: 40px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.2s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.card h3 {
  color: #333;
  margin-bottom: 10px;
}

.card p {
  color: #666;
  font-size: 14px;
}

.info {
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.info h2 {
  color: #667eea;
  margin-bottom: 15px;
  font-size: 18px;
}

.info p {
  color: #333;
  margin-bottom: 8px;
  font-size: 14px;
}
</style>
