<template>
  <div class="wrjPopOver" id="wrjPopOver">
    <dv-border-box-11
      class="box"
      title="无人机机巢"
      :titleWidth="120"
      :color="['#4BF1F2', 'rgba(0, 0, 0, 0.5)']"
      backgroundColor="rgba(70, 92, 121, 0.7)"
    >
      <div class="btn">
        <el-button type="info" icon="el-icon-switch-button" round size="mini">待机</el-button>
      </div>
      <div class="top">
        <div></div>
        <div>距离：0</div>
        <div>高度：0</div>
        <div style="display: flex">
          <battery-icon :quantity="80" style="width: 70px"></battery-icon>
        </div>
      </div>
      <div class="bottom">
        <div>
          <span class="icon">
            <svg t="1725441450907" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6839" width="32" height="32">
              <path d="M174.5 394.1h331.2c91 0 166-73.2 166.3-164.2 0.3-91-73.7-165.1-164.7-165.1-43.2 0-84 16.6-114.9 46.7-15.5 15.1-27.7 32.9-36.2 52.2-12.7 29.1 8.4 61.7 40.1 62.6 18.5 0.5 35.2-10.4 42.6-27.3 11.6-26.2 37.7-44.2 68.3-44.2 41.4 0 75.1 33.9 74.7 75.4-0.4 41.1-34.5 73.9-75.6 73.9H174.5c-24.9 0-45 20.1-45 45s20.2 45 45 45zM189.3 634.2l0.6 45-0.6-45zM682 626.9c-0.6 0-0.8 0-427.3 6.3-7.3 0.1-14.2 0.2-20.5 0.3-24.8 0.4-44.7 20.8-44.3 45.6 0.3 24.9 20.8 44.8 45.7 44.4 6.3-0.1 13.2-0.2 20.5-0.3 124.9-1.9 415.3-6.2 426.2-6.3 42.8 0.2 77.2 36.5 74.2 80-2.8 39.8-35.9 70-75.7 69.3-30.2-0.5-55.9-18.5-67.2-44.5-7.3-16.8-24.1-27.5-42.5-27-31.7 0.9-52.8 33.5-40.1 62.6 8.4 19.4 20.6 37.1 36.2 52.2 30.9 30.1 71.8 46.7 115 46.7 91.8-0.1 166.8-77 164.5-168.8-2.3-88.9-75.3-160.5-164.7-160.5z" p-id="6840" fill="#e6e6e6"></path>
            </svg>
          </span>
          <span>-m/s</span>
          <span class="text">风速</span>
        </div>
        <div>
          <span class="icon">
            <svg t="1725441506348" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7938" width="32" height="32">
              <path d="M772.338983 138.847458a251.661017 251.661017 0 0 0-37.402034 2.776949A321.084746 321.084746 0 0 0 156.20339 247.842712 199.59322 199.59322 0 0 0 0 442.576271a199.59322 199.59322 0 0 0 199.59322 199.593221h572.745763a251.661017 251.661017 0 0 0 0-503.322034z m0 407.864406H199.59322a104.135593 104.135593 0 0 1-22.823051-205.754576l58.576272-13.016949 13.624406-58.402712a225.627119 225.627119 0 0 1 406.823051-74.456949l33.670509 49.811525 59.530847-8.677966A162.538305 162.538305 0 0 1 772.338983 234.305085a156.20339 156.20339 0 1 1 0 312.406779zM112.813559 694.237288h69.423729v190.915254h-69.423729zM295.050847 754.983051h69.423729v190.915254h-69.423729zM477.288136 833.084746h69.423728v190.915254h-69.423728zM659.525424 763.661017h69.423729v190.915254h-69.423729zM841.762712 694.237288h69.423729v190.915254h-69.423729z" p-id="7939" fill="#ffffff"></path>
            </svg>
          </span>
          <span>-mm</span>
          <span class="text">雨量</span>
        </div>
        <div>
          <span class="icon">
            <svg t="1725441535793" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9089" width="32" height="32">
              <path d="M512 17.066667C419.271111 17.066667 124.586667 369.777778 124.586667 609.848889c0 218.453333 174.08 397.084444 387.413333 397.084444 213.333333 0 387.413333-178.631111 387.413333-397.084444C899.413333 369.777778 604.728889 17.066667 512 17.066667z m313.457778 592.782222c0 177.493333-140.515556 321.991111-313.457778 321.991111s-313.457778-144.497778-313.457778-321.991111C198.542222 392.533333 459.093333 117.191111 512 93.297778c52.906667 23.893333 313.457778 299.235556 313.457778 516.551111z" fill="#e6e6e6" p-id="9090"></path>
            </svg>
          </span>
          <span>-%</span>
          <span class="text">湿度</span>
        </div>
      </div>
    </dv-border-box-11>
  </div>
</template>

<script setup>
import IconText from '../components/icon-text.vue'
import batteryIcon from './batteryIcon.vue'
</script>

<style scoped>
.wrjPopOver {
  position: absolute;
  top: 30%;
  left: 20%;
  width: 400px;
  height: 300px;
  z-index: 50;
  box-sizing: border-box;
  pointer-events: auto;
}

:deep(.dv-border-box-11) {
  pointer-events: none;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  color: #fff;
}

:deep(.dv-border-box-11 text) {
  font-size: 14px;
  padding: 0 10px;
  fill: #4bf1f2 !important;
}

:deep(.dv-border-box-11 polygon:nth-child(7)),
:deep(.dv-border-box-11 polygon:nth-child(8)),
:deep(.dv-border-box-11 polygon:nth-child(9)),
:deep(.dv-border-box-11 polygon:nth-child(10)),
:deep(.dv-border-box-11 polygon:nth-child(11)),
:deep(.dv-border-box-11 polygon:nth-child(12)) {
  display: none !important;
}

:deep(.dv-border-box-11 .btn) {
  text-align: right;
}

:deep(.dv-border-box-11 .top) {
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 30%;
}

:deep(.dv-border-box-11 .bottom) {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

:deep(.dv-border-box-11 .top div) {
  flex: 1;
}

:deep(.dv-border-box-11 .bottom div) {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

:deep(.dv-border-box-11 .bottom div span) {
  padding: 5px;
}
</style>
