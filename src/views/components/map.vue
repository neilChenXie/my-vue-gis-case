<template>
  <div class="map_wrapper">
    <div id="map" ref="mapRef"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Module-level global variables (shared between component instances)
let map = null
let layer = null
let circleMarker = null
let markers = null
let imageLayer = null
let polygon = null
let fixedMarkers = null

// Image URL for the site plan
const imgUrl = '/img/hangpai1.jpg'

// Highlight area coordinates
const latlngArr1 = [
  [22.853376, 113.582963],
  [22.852963, 113.583334],
  [22.852711, 113.581985],
  [22.852298, 113.582356]
]

const latlngArr2 = ref([])
const latlngArr3 = ref([])

const radius = ref(5)
const ifWarning = ref(true)

const mapRef = ref(null)
let flashInterval = null

// Event bus
import { inject } from 'vue'
const bus = inject('bus')

// HTTP service
import { inject as injectHttp } from 'vue'
const http = injectHttp('http')

// Current route
import { useRoute } from 'vue-router'
const route = useRoute()

onMounted(() => {
  initMap2()

  // Listen to lastPoint event
  bus.on('lastPoint', (value) => {
    if (value === 83776) {
      map.setView([22.850418, 113.585323], 18)
      shineBg(latlngArr1)
    } else if (value === 84579) {
      map.setView([22.84832, 113.587421], 18)
      shineBg(latlngArr2.value)
    } else if (value === 84050) {
      map.setView([22.846338, 113.589403], 18)
      shineBg(latlngArr3.value)
    } else {
      map.setView([22.851413015176588, 113.58502188514711], 18)
      shineBg(latlngArr1)
    }
  })
})

onBeforeUnmount(() => {
  bus.off('lastPoint')
  if (flashInterval) {
    clearInterval(flashInterval)
  }
  if (map) {
    map.remove()
  }
})

const initMap2 = () => {
  map = L.map('map', {
    crs: L.CRS.EPSG3857,
    minZoom: 14,
    maxZoom: 18,
    bearing: -1,
    rotate: true
  }).setView([32.24110171579493, 119.21755124936298], 16)

  layer = L.tileLayer(
    'http://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
    {
      subdomains: ['1', '2', '3', '4'],
      minZoom: 1,
      maxZoom: 18
    }
  )
  map.addLayer(layer)

  const imageBounds = [
    [22.853893522621053, 113.58657799224854],
    [22.859546496988336, 113.58902421188356],
    [22.859341309454086, 113.60271456909181],
    [22.849144074848288, 113.59035458755493]
  ]

  imageLayer = L.imageOverlay(imgUrl, imageBounds, {
    opacity: 1,
    zIndex: 20,
    className: 'imageLayer'
  }).addTo(map)
  imageLayer.bringToBack()

  const imgLayerDom = document.getElementsByClassName('imageLayer')[0]
  addRotate(imgLayerDom, 51)

  map.on('zoomstart', () => {
    imageLayer.setOpacity(0)
  })

  updateCircleRadius()

  initPonits()

  map.on('zoomend', () => {
    const currentZoom = map.getZoom()
    addRotate(imgLayerDom, 51)
    imageLayer.setOpacity(1)

    if (markers) {
      markers.clearLayers()
    }
    updateCircleRadius()
    setTimeout(() => {
      initPonits()
    }, 0)
  })

  shineBg(latlngArr1)

  setTimeout(() => {
    addFixedPoints()
  }, 2000)
}

const addRotate = (element, degree) => {
  const currentTransform = element.style.transform
  const rotateValue = `rotate(${degree}deg)`
  if (currentTransform) {
    element.style.transform = `${currentTransform} ${rotateValue}`
  } else {
    element.style.transform = rotateValue
  }
}

const updateCircleRadius = () => {
  const currentZoom = map.getZoom()

  switch (currentZoom) {
    case 14:
    case 15:
      radius.value = 11
      break
    case 16:
    case 17:
      radius.value = 12
      break
    case 18:
      radius.value = 15
      break
    default:
      radius.value = 15
  }
}

const addFixedPoints = () => {
  const fixedPoints = [
    { lat: 32.241450772678675, lng: 119.21237698675084, name: '装载机', category: '工程机械类', location: '堆场1' },
    { lat: 32.241461554657064, lng: 119.21287617613213, name: '挖掘机', category: '工程机械类', location: '堆场2' },
    { lat: 32.241291767562515, lng: 119.21361843990141, name: '卷钢', category: '钢铁制品类', location: '堆场3' },
    { lat: 32.24036436410338, lng: 119.21219360943986, name: '压力容器', category: '设备构件类', location: '堆场4' },
    { lat: 32.240375881856075, lng: 119.21295034529128, name: '轮胎', category: '汽车零部件类', location: '堆场5' },
    { lat: 32.24000830185076, lng: 119.21356512686933, name: '开关柜', category: '电气设备类', location: '堆场6' }
  ]

  fixedMarkers = L.layerGroup()

  fixedPoints.forEach((point) => {
    const circle = L.circleMarker([point.lat, point.lng], {
      radius: radius.value,
      color: '#e9820c',
      fill: true,
      fillColor: '#e9820c',
      weight: 1
    })

    circle.on('click', () => {
      showPointDialog(point)
    })

    circle.addTo(fixedMarkers)
  })

  fixedMarkers.addTo(map)
}

const showPointDialog = (point) => {
  // Using Element Plus ElMessageBox equivalent in Vue 3
  import('element-plus').then(({ ElMessageBox }) => {
    ElMessageBox({
      title: '物品信息',
      message: `
        <div>
          <p><strong>名称：</strong> ${point.name}</p>
          <p><strong>类别：</strong> ${point.category}</p>
          <p><strong>位置：</strong> ${point.location}</p>
        </div>
      `,
      confirmButtonText: '确定',
      closeOnClickModal: true,
      dangerouslyUseHTMLString: true
    })
  })
}

const initPonits = () => {
  if (route.name === 'sspDistanceMonitor') {
    initFor()
  }
}

const initFor = () => {
  for (let i = 1; i < 15; i++) {
    pointsInit2(22.854015 - i * 0.00058, 113.5824 + i * 0.00051, i)
  }
}

const pointsInit2 = (initLAT, initLNG, i) => {
  markers = L.layerGroup()

  for (let j = 1; j < 8; j++) {
    for (let z = 1; z < 9; z++) {
      initLAT = parseFloat((initLAT - 0.0000591).toFixed(6))
      initLNG = parseFloat((initLNG + 0.0000531).toFixed(6))

      // Record corner points for latlngArr2 when i == 6
      if (i === 6 && j === 1 && z === 1) {
        latlngArr2.value.push([initLAT, initLNG])
      }
      if (i === 6 && j === 1 && z === 8) {
        latlngArr2.value.push([initLAT, initLNG])
      }
      if (i === 6 && j === 7 && z === 1) {
        latlngArr2.value.push([initLAT, initLNG])
      }
      if (i === 6 && j === 7 && z === 8) {
        latlngArr2.value.push([initLAT, initLNG])
      }

      // Record corner points for latlngArr3 when i == 14
      if (i === 14 && j === 1 && z === 1) {
        latlngArr3.value.push([initLAT, initLNG])
      }
      if (i === 14 && j === 1 && z === 8) {
        latlngArr3.value.push([initLAT, initLNG])
      }
      if (i === 14 && j === 7 && z === 1) {
        latlngArr3.value.push([initLAT, initLNG])
      }
      if (i === 14 && j === 7 && z === 8) {
        latlngArr3.value.push([initLAT, initLNG])
      }

      // Red for warning points, aqua for normal
      const isWarning = j === 2 && z === 5

      circleMarker = L.circleMarker(
        [initLAT, initLNG],
        {
          radius: radius.value,
          color: isWarning ? 'red' : 'aqua',
          fill: true,
          fillColor: isWarning ? 'red' : 'aqua'
        }
      )

      if (z === 8) {
        initLAT = parseFloat((initLAT + 0.00036).toFixed(5))
        initLNG = parseFloat((initLNG - 0.000587).toFixed(6))
      }

      circleMarker.on('click', (item) => {
        bus.emit('closePopover', false)

        ifWarning.value = item.sourceTarget.options.color !== 'aqua'

        http.get('/port/getPointInfo', {
          params: { pointId: '28710' }
        }).then((res) => {
          bus.emit('getPointInfo', {
            info: res.data,
            ifWarning: ifWarning.value
          })
        })
      })

      circleMarker.addTo(markers)
    }
  }

  map.addLayer(markers)
}

const shineBg = (latlngArr) => {
  if (polygon) {
    map.removeLayer(polygon)
  }

  const lat1 = latlngArr[0][0] + 0.0001
  const lng1 = latlngArr[0][1] + 0.00004
  const lat2 = latlngArr[1][0]
  const lng2 = latlngArr[1][1] + 0.00011
  const lat3 = latlngArr[3][0] - 0.00011
  const lng3 = latlngArr[3][1] - 0.00002
  const lat4 = latlngArr[2][0] - 0.00001
  const lng4 = latlngArr[2][1] - 0.0001

  polygon = L.polygon(
    [
      [lat1, lng1],
      [lat2, lng2],
      [lat3, lng3],
      [lat4, lng4]
    ],
    {
      color: '#e9820c',
      weight: 1,
      opacity: 1,
      className: 'polygon'
    }
  ).addTo(map)
  polygon.bringToBack()

  makeRectangleFlash(polygon, 500)
}

const makeRectangleFlash = (layer, interval) => {
  if (flashInterval) {
    clearInterval(flashInterval)
  }
  flashInterval = setInterval(() => {
    const newOpacity = layer.options.opacity === 1 ? 0 : 1
    layer.setStyle({ opacity: newOpacity })
  }, interval)
}

// Watch route changes
import { watch } from 'vue'
watch(() => route.path, (to) => {
  if (to === '/sspDistanceMonitor') {
    bus.emit('openMarket', { initFor: initFor })
  } else {
    if (markers) {
      bus.emit('closeMarket', markers)
    }
  }
})
</script>

<style scoped>
@import url('./leaflet.css');

.map_wrapper {
  width: 100%;
  height: 100%;
}

#map {
  width: 100%;
  height: 100%;
  z-index: 0;
}

.icon-container {
  display: flex;
}

.blue-box {
  background-color: #9ec2de;
  padding: 5px;
  display: inline-block;
  border-radius: 10px;
}

.blue-box i {
  font-size: 14px;
  color: #fff;
  margin: 10px;
}

:deep(.polygon) {
  fill-opacity: 0.4 !important;
}

.fixed-point-dialog p {
  margin: 8px 0;
  font-size: 14px;
  line-height: 1.6;
}
</style>
