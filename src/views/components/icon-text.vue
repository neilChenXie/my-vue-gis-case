<template>
  <div class="icon-text">
    <i id="icon" :class="iconClass"></i>
    <span>{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  iconClass: String,
  text: String
})
</script>

<style scoped>
.icon-text {
  display: flex;
  align-items: center;
  font-size: 14px;
  scale: 0.9;
  padding: 5px 20px;
  height: 30px;
  line-height: 30px;
  display: inline-block;
  background: url('/img/icon-text.png') no-repeat;
  background-size: 100% 100%;
  background-attachment: fixed;
}

#icon {
  margin-right: 8px;
  color: #57d8de;
}

span {
  color: #fff;
}
</style>
