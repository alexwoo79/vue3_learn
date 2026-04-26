<template>
  <div class="app">
    <h2 class="title">Vue 路由测试</h2>
    <!-- 导航区 -->
    <nav class="nav">
      <!-- 路由链接 -->
      <RouterLink to="/" active-class="active">首页</RouterLink>
      <RouterLink :to="{ name: 'news' }" active-class="active">新闻</RouterLink>
      <RouterLink :to="{ path: '/about' }" active-class="active">关于</RouterLink>
    </nav>
    <!-- 展示区 -->
    <div class="main-content">
      <h3>欢迎来到 Vue 路由测试页面！</h3>
      <!-- 展示路由匹配的组件内容 -->
      <RouterView></RouterView>
    </div>
  </div>
</template>

<script lang="ts" setup>
// 引入 RouterView 组件用于展示路由匹配的组件内容
import { RouterView,RouterLink } from 'vue-router';
</script>

<style scoped>
.app { 
  min-height: 100vh;
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #333;
  padding: 40px 0;
}

.title {
  margin-bottom: 24px;
  font-size: 2.2rem;
  letter-spacing: 2px;
  color: #2c3e50;
}

.nav {
  width: 360px;
  background: #fff;
  border-radius: 30px;
  box-shadow: 0 2px 12px rgba(44, 62, 80, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32px;
  margin-bottom: 32px;
  height: 56px;
}
.active {
  background: #16a085;
  color: #fff;
}
.nav a {
  text-decoration: none;
  color: #2c3e50;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 8px 18px;
  border-radius: 18px;
  transition: background 0.2s, color 0.2s;
}

.nav a:hover {
  background: #a8edea;
  color: #fff;
}

.main-content {
  width:800px;
  min-height: 160px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(44, 62, 80, 0.10);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 12px;
  font-size: 1.1rem;
  color: #2c3e50;
  padding: 32px 24px;
}

.main-content h3 {
  margin-bottom: 12px;
  font-size: 1.3rem;
  color: #16a085;
}

.main-content p {
  margin: 0;
  color: #555;
}
</style>