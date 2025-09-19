<script setup>
import { RouterView } from 'vue-router'
import BHeader from './components/BHeader.vue'
</script>

<template>
  <div>

    <header>
      <BHeader />
    </header>
    <main class="container page-container my-4">
      <RouterView />
    </main>
  </div>
</template>

<!-- 全站样式：不要 scoped，这样所有页面都会生效 -->
<style>
/* 统一内容区域的“读写宽度 + 内边距 + 圆角 + 字体” */
.page-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 80vw;
  margin: 0 auto;
  padding: 20px;
  border-radius: 10px;

  /* 需要“卡片感”可打开下面两行 */
  /* background: #fff; */
  /* border: 1px solid #eee; */
}

/* 统一卡片风格（表单下方的卡片、其他页面共用） */
.card {
  border: 1px solid #ccc;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.card-header {
  background-color: #275fda;
  color: #fff;
  padding: 10px;
  border-radius: 10px 10px 0 0;
}
.list-group-item {
  padding: 10px;
}

/* 统一输入聚焦态（替代之前按 #id 的写法） */
.form-control:focus,
.form-check-input:focus {
  border-color: #ccc;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>
