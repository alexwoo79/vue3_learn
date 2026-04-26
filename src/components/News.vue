<template>
    <div class="news">
      <div class="news-list-area">
        <div class="news-list-title">新闻列表</div>
        <ul class="news-list">
          <li v-for="news in newslist" :key="news.id">
            <RouterLink 
              :to="{ 
                path: '/news/detail', 
                query: { id: news.id, title: news.title, content: news.content } 
              }"
              class="news-link"
            >
              {{ news.title }}
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="news-detail-area">
        <RouterView></RouterView>
      </div>
    </div>
</template>
<script setup lang="ts" name="News">
import { reactive } from 'vue';
import { RouterView, RouterLink } from 'vue-router';

interface News {
  id: number;
  title: string;
  content: string;
}

const newslist = reactive<News[]>([
  { id: 1, title: '新闻1', content: '新闻1的内容' },
  { id: 2, title: '新闻2', content: '新闻2的内容' },
  { id: 3, title: '新闻3', content: '新闻3的内容' },
  { id: 4, title: '新闻4', content: '新闻4的内容' },
  { id: 5, title: '新闻5', content: '新闻5的内容' }
]);

</script>

<style scoped>
.news {
  display: flex;
  gap: 40px;
  align-items: flex-start;
  justify-content: center;
}
.news-list-area {
  min-width: 220px;
  background: #fafbfc;
  border-radius: 8px;
  box-shadow: 0 2px 8px #f0f1f2;
  padding: 24px 16px 16px 16px;
}
.news-list-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
  text-align: center;
}
.news-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.news-list > li {
  line-height: 28px;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
}
.news-list > li:last-child {
  border-bottom: none;
}
.news-link {
  color: #1677ff;
  text-decoration: none;
  font-size: 16px;
  padding: 2px 6px;
  border-radius: 4px;
  transition: background 0.2s, color 0.2s;
}
.news-link:hover, .news-link.router-link-exact-active {
  background: #e6f4ff;
  color: #0056b3;
}
.news-detail-area {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px #f0f1f2;
  padding: 24px 32px 24px 32px;
  min-width: 320px;
}
</style>