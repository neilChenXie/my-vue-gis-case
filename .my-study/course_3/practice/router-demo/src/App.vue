<template>
  <div class="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="logo">路由练习</div>
      <div class="nav-links">
        <router-link to="/home">首页</router-link>
        <router-link to="/users">用户列表</router-link>
      </div>
    </nav>

    <!-- 路由视图 -->
    <main class="main-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup>
/**
 * 第三课练习：App.vue
 *
 * 本组件演示：
 * 1. router-link 声明式导航
 * 2. router-view 路由视图
 */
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
  display: flex;
  flex-direction: column;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0 30px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.logo {
  color: white;
  font-size: 20px;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.2s;
}

.nav-links a:hover {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.nav-links a.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  color: white;
}

.main-content {
  flex: 1;
  padding: 30px;
}
</style>
