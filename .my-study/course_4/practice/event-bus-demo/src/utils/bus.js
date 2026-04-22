import mitt from 'mitt'

/**
 * 第四课练习：mitt 事件总线
 *
 * mitt 是一个轻量级的事件总线
 * 用于非父子组件间的通信
 */

const eventBus = mitt()

export default eventBus
