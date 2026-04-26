<template>
  <div class="detail-area">
    <div class="detail-title">新闻详情</div>
    <ul class="detail-list">
      <li><span class="label">编号：</span>{{ route.query.id }}</li>
      <li><span class="label">标题：</span>{{ route.query.title }}</li>
      <li><span class="label">内容：</span>{{ route.query.content }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts" name="Detail">
import { useRoute } from 'vue-router';

const route = useRoute();

</script>

<style scoped>
.detail-area {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px #f0f1f2;
  padding: 24px 32px 24px 32px;
  min-width: 320px;
}
.detail-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #1677ff;
  text-align: center;
}
.detail-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.detail-list > li {
  line-height: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 12px;
}
.detail-list > li:last-child {
  border-bottom: none;
}
.label {
  color: #888;
  font-weight: 500;
}
</style>