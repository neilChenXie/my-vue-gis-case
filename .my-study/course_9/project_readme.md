# 课程9练习项目：Vue 3 多组件通信与层级管理

## 项目说明

本项目是一个简化版的港口堆场管理系统，展示了Vue 3中的多组件通信、z-index层级控制和简单的地图模拟。

## 功能特性

- 模拟地图展示（使用div模拟地图界面）
- 点击标记弹出信息（使用mitt事件总线）
- 左侧菜单切换区域（provide/inject通信）
- 响应式层级控制

## 运行方式

```bash
cd course_9_project
npm install
npm run dev
```

## 项目结构

```
course_9_project/
├── index.html
├── package.json
└── src/
    ├── main.js           # 全局配置：mitt事件总线、HTTP服务、provide注入
    ├── App.vue           # 根组件
    └── views/
        ├── home.vue      # 主布局容器，z-index层级管理
        ├── components/
        │   ├── map模拟.vue    # 模拟地图，点击标记发送事件
        │   ├── header.vue    # 顶部导航
        │   └── menu.vue      # 左侧菜单
        └── monitor/
            ├── index.vue     # 监测页面容器
            └── popover.vue   # 信息弹窗
```

## 核心概念

1. **z-index层级**：通过CSS控制各组件的显示层级
2. **provide/inject**：父组件提供bus和http，子组件注入使用
3. **mitt事件总线**：组件间通信的中央通道
4. **模块级变量**：map.vue中的模块级变量实现状态共享

## 练习任务

1. 修改menu.vue添加第4个区域选项
2. 修改map模拟.vue，在点击标记时发送不同类型的事件
3. 修改home.vue调整层级顺序