<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // window.devicePixelRatio scaling can be added here if needed
})
</script>

<style>
html {
  width: 100%;
  height: 100%;
  min-width: 1400px;
  overflow: hidden;
}
body {
  margin: 0;
  padding: 0;
  height: 100%;
}
#app {
  height: 100%;
  width: 100%;
}
</style>
