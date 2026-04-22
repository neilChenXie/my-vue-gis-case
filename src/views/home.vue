<template>
  <div class="home">
    <mapLayer></mapLayer>
    <div class="title_wrap">
      <headerVue></headerVue>
    </div>
    <div class="menu">
      <div class="left-wrapper">
        <div @click="goTo('/sspDistanceMonitor', 1)">
          <svg
            t="1722322105375"
            class="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="8169"
            width="48"
            height="48"
          >
            <path
              d="M896 96c17.673 0 32 14.327 32 32v256c0 17.673-14.327 32-32 32H672v480c0 17.496-14.042 31.713-31.47 31.996L640 928H384c-17.673 0-32-14.327-32-32V416H128c-17.496 0-31.713-14.042-31.996-31.47L96 384V128c0-17.673 14.327-32 32-32zM608 672H416v192h192V672z m0-256H416v192h192V416zM352 160H160v192h192V160z m256 0H416v192h192V160z m256 0H672v192h192V160z"
              p-id="8170"
              :fill="activeIndex == 1 ? '#FACC4B' : '#ffffff'"
            ></path>
          </svg>
          <span :style="{ color: activeIndex == 1 ? '#FACC4B' : '#ffffff' }"
            >钢管桩位移 <br />监测</span
          >
        </div>
        <div @click="goTo('/uavPatrol', 2)">
          <svg
            t="1722322276636"
            class="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="9286"
            width="48"
            height="48"
          >
            <path
              d="M679.082667 107.946667a32 32 0 0 1 24.917333-11.946667H938.666667a32 32 0 0 1 24.917333 52.053333l-618.666667 768a32 32 0 0 1-24.917333 11.946667H85.333333a32 32 0 0 1-24.917333-52.053333l618.666667-768z m40.234666 52.053333L152.192 864h152.490667l567.125333-704h-152.490667z"
              p-id="9287"
              :fill="activeIndex == 2 ? '#FACC4B' : '#ffffff'"
            ></path>
            <path
              d="M56.448 114.176A32 32 0 0 1 85.333333 96h234.666667a32 32 0 0 1 24.917333 11.946667l618.666667 768A32 32 0 0 1 938.666667 928h-234.666667a32 32 0 0 1-24.917333-11.946667l-618.666667-768a32 32 0 0 1-3.968-33.877333zM152.192 160l567.125333 704h152.490667L304.64 160H152.192z"
              p-id="9288"
              :fill="activeIndex == 2 ? '#FACC4B' : '#ffffff'"
            ></path>
          </svg>
          <span :style="{ color: activeIndex == 2 ? '#FACC4B' : '#ffffff' }"
            >无人机巡查</span
          >
        </div>
        <div @click="goTo('/envAndEquMonitor', 3)">
          <svg
            t="1722322328800"
            class="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="10597"
            width="48"
            height="48"
          >
            <path
              d="M810.666667 960H213.333333c-36.266667 0-64-27.733333-64-64V128c0-36.266667 27.733333-64 64-64h597.333334c36.266667 0 64 27.733333 64 64v768c0 36.266667-27.733333 64-64 64zM213.333333 106.666667c-12.8 0-21.333333 8.533333-21.333333 21.333333v768c0 12.8 8.533333 21.333333 21.333333 21.333333h597.333334c12.8 0 21.333333-8.533333 21.333333-21.333333V128c0-12.8-8.533333-21.333333-21.333333-21.333333H213.333333z"
              :fill="activeIndex == 3 ? '#FACC4B' : '#ffffff'"
              p-id="10598"
            ></path>
            <path
              d="M533.333333 448c-4.266667 0-10.666667-2.133333-14.933333-6.4l-81.066667-72.533333-81.066666 72.533333c-6.4 6.4-14.933333 6.4-23.466667 4.266667-8.533333-2.133333-12.8-10.666667-12.8-19.2V85.333333c0-12.8 8.533333-21.333333 21.333333-21.333333h192c12.8 0 21.333333 8.533333 21.333334 21.333333v341.333334c0 8.533333-4.266667 17.066667-12.8 19.2-2.133333 2.133333-6.4 2.133333-8.533334 2.133333z m-96-128c4.266667 0 10.666667 2.133333 14.933334 6.4l59.733333 53.333333V106.666667h-149.333333v273.066666l59.733333-53.333333c4.266667-4.266667 10.666667-6.4 14.933333-6.4zM554.666667 618.666667H341.333333c-12.8 0-21.333333-8.533333-21.333333-21.333334s8.533333-21.333333 21.333333-21.333333h213.333334c12.8 0 21.333333 8.533333 21.333333 21.333333s-8.533333 21.333333-21.333333 21.333334zM682.666667 746.666667H341.333333c-12.8 0-21.333333-8.533333-21.333333-21.333334s8.533333-21.333333 21.333333-21.333333h341.333334c12.8 0 21.333333 8.533333 21.333333 21.333333s-8.533333 21.333333-21.333333 21.333334z"
              :fill="activeIndex == 3 ? '#FACC4B' : '#ffffff'"
              p-id="10599"
            ></path>
          </svg>
          <span :style="{ color: activeIndex == 3 ? '#FACC4B' : '#ffffff' }">
            环境和设备<br />
            监测</span
          >
        </div>
      </div>
    </div>
    <div class="overlays">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import headerVue from './components/headerVue.vue'
import mapLayer from './components/map.vue'

const router = useRouter()
const route = useRoute()
const bus = inject('bus')
const http = inject('http')

const activeIndex = ref(1)
const loading = ref(true)

onMounted(() => {
  activeIndex.value = parseInt(sessionStorage.getItem('activeIndex')) || 1

  bus.on('closeLoading', (bool) => {
    loading.value = false
  })

  bus.on('closeMarket', (markers) => {
    if (markers && markers.clearLayers) {
      markers.clearLayers()
    }
  })

  bus.on('openMarket', (vm) => {
    if (vm && vm.initFor) {
      vm.initFor()
    }
  })

  initPointInfo()
})

const goTo = (val, num) => {
  // Navigation can be enabled if needed
  // activeIndex.value = num
  // sessionStorage.setItem('activeIndex', num)
  // router.push(val)
}

const initPointInfo = () => {
  http.get('/port/getPointInfo', {
    params: { pointId: '28710' }
  }).then((res) => {
    bus.emit('getPointInfo', {
      info: res.data,
      ifWarning: true
    })
  })
}
</script>

<style scoped>
.home {
  height: 100%;
  width: 100%;
  min-width: 1200px;
}

.overlays {
  position: absolute !important;
  right: 10px !important;
  left: 0;
  top: 70px !important;
  z-index: 21;
  height: calc(100% - 20px);
  box-sizing: border-box;
  width: 100%;
  min-width: 1200px;
  pointer-events: none;
}

.left-wrapper {
  padding: 20px;
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translate(0, -50%);
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 3;
}

.left-wrapper div {
  display: flex;
  flex-direction: column;
  font-size: 16px;
  margin-bottom: 30px;
  text-align: center;
}

.left-wrapper div svg {
  width: 50px;
  height: 50px;
  margin: 0 auto;
  margin-bottom: 10px;
}

.left-wrapper div span {
  color: #fff;
}

.title_wrap {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  height: 60px;
  box-sizing: border-box;
  background-image: url('/img/title.png');
  width: 100%;
  position: fixed;
  background-size: 100% 130%;
  margin-bottom: 4px;
  min-width: 1200px;
}
</style>
