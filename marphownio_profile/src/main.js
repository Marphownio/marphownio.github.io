import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/global.css'  // 引入全局样式

const pinia = createPinia()


createApp(App).use(router).use(ElementPlus).use(pinia).mount('#app')
