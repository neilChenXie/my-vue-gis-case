<template>
  <div class="app-container">
    <headerVue></headerVue>
    <div class="content">
      <mapView></mapView>
      <menuView></menuView>
      <div class="overlays">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup>
import headerVue from './components/header.vue'
import mapView from './components/mapView.vue'
import menuView from './components/menu.vue'
</script>

<style>
.app-container {
  height: 100%;
  width: 100%;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.content {
  position: relative;
  height: calc(100% - 60px);
}

.overlays {
  position: absolute;
  right: 10px;
  top: 10px;
  bottom: 10px;
  width: 400px;
  z-index: 21;
  pointer-events: none;
}
</style>