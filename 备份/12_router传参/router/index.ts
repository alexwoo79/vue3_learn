//creat a router instance. and export it so that it can be used in a Vue app.

// 引入 Vue 和 App 组件
import { createRouter ,createWebHistory ,createWebHashHistory} from "vue-router" 
import Home from "@/components/Home.vue"
import About from "@/components/About.vue"
import News from "@/components/News.vue"

// 创建一个路由实例
const router = createRouter({
  // 配置路由模式
    history: createWebHistory(),
    // history: createWebHashHistory(),
    // history : createWebHashHistory(),

  // 配置路由映射表
  routes: [
    {
      path: "/",
      component: Home
    },
    {
      path: "/about",
      component: About
    },
    {
      path: "/news",
      component: News
    }
  ]
})
// 导出路由实例
export default router