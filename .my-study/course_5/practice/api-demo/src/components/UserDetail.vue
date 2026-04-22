<template>
  <div class="user-detail" v-if="user">
    <button class="close-btn" @click="$emit('close')">← 返回列表</button>

    <div class="detail-header">
      <div class="avatar-large">{{ user.name.charAt(0) }}</div>
      <div class="header-info">
        <h2>{{ user.name }}</h2>
        <p>{{ user.email }}</p>
        <span class="badge">{{ user.company?.name }}</span>
      </div>
    </div>

    <div class="info-grid">
      <div class="info-card">
        <h4>📞 联系电话</h4>
        <p>{{ user.phone }}</p>
      </div>
      <div class="info-card">
        <h4>🌐 网站</h4>
        <p>{{ user.website }}</p>
      </div>
      <div class="info-card">
        <h4>🏠 城市</h4>
        <p>{{ user.address?.city }}</p>
      </div>
      <div class="info-card">
        <h4>🏢 公司</h4>
        <p>{{ user.company?.name }}</p>
      </div>
    </div>

    <div class="address-section">
      <h4>📍 地址</h4>
      <p>{{ user.address?.street }}, {{ user.address?.city }}, {{ user.address?.zipcode }}</p>
    </div>
  </div>
</template>

<script setup>
/**
 * 第五课练习：UserDetail.vue 用户详情组件
 *
 * 本组件演示：
 * 1. props 接收用户详情数据
 * 2. $emit 触发关闭事件
 */

defineProps({
  user: {
    type: Object,
    default: null
  }
})

defineEmits(['close'])
</script>

<style scoped>
.user-detail {
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.close-btn {
  background: #f5f5f5;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  margin-bottom: 20px;
  transition: all 0.2s;
}

.close-btn:hover {
  background: #e0e0e0;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 25px;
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
  flex-shrink: 0;
}

.header-info h2 {
  margin-bottom: 5px;
}

.header-info p {
  opacity: 0.9;
  margin-bottom: 10px;
}

.badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 13px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 25px;
}

.info-card {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
}

.info-card h4 {
  color: #666;
  font-size: 13px;
  margin-bottom: 8px;
}

.info-card p {
  color: #333;
  font-size: 15px;
}

.address-section {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
}

.address-section h4 {
  color: #666;
  font-size: 13px;
  margin-bottom: 8px;
}

.address-section p {
  color: #333;
  font-size: 15px;
}
</style>
