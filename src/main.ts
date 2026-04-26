// 引入 Vue 和 App 组件

import { createApp } from "vue" // 引入 Vue 的 createApp 方法
import App from "./App.vue" // 引入 App 组件
import router from "./router"

// 创建 Vue 应用并挂载到 #app 元素上    
const app = createApp(App)

app.use(router) // 使用路由插件

app.mount("#app") // 将 Vue 应用挂载到 id 为 app 的 DOM 元素上