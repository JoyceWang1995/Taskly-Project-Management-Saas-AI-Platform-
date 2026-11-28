<script setup>
import { RouterView } from 'vue-router'
import TopNavbar from './components/TopNavbar.vue'
// import FloatingInput from './components/FloatingInput.vue'
</script>

<template>
  <div class="min-h-screen bg-black text-white">
    <!-- 顶部导航栏 -->
    <TopNavbar />
    
    <!-- 主内容区域 -->
    <main class="pt-40 pb-28 px-6">
      <RouterView />
    </main>
    
    <!-- 底部浮动输入栏 -->
    <!-- <FloatingInput /> -->
  </div>
</template>

<style>
@import './style.css';
</style>
