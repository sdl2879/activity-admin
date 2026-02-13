// 导入Vue核心函数
import { createApp } from 'vue'
// 导入Pinia状态管理库
import { createPinia } from 'pinia'
// 导入Element Plus UI组件库
import ElementPlus from 'element-plus'
// 导入Element Plus样式文件
import 'element-plus/dist/index.css'
// 导入应用根组件
import App from './App.vue'
// 导入路由配置
import router from './router'

// 创建Vue应用实例
const app = createApp(App)
// 安装Pinia状态管理插件
app.use(createPinia())
// 安装路由插件
app.use(router)
// 安装Element Plus UI组件库
app.use(ElementPlus)
// 将应用挂载到DOM元素上（ID为'app'的元素）
app.mount('#app')
