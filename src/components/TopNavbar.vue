<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import userAvatar from '../assets/images/user-avatar.png'

const route = useRoute()

const navItems = [
  { name: 'Revenue', activePath: '/revenue', activeColor: 'bg-purple-500' },
  { name: 'Documents', activePath: '/planning', activeColor: 'bg-blue-500' },
  { name: 'Reports', activePath: '/reports', activeColor: 'bg-emerald-500' },
  { name: 'Schedule', activePath: '/schedule', activeColor: 'bg-lime-400' },
  { name: 'Tasks', activePath: '/tasks', activeColor: 'bg-orange-400' }
]

const currentUser = {
  name: 'Emily Scot',
  avatar: userAvatar
}

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-black">
    <div class="max-w-[1800px] mx-auto px-8 py-6">
      <div class="flex items-center justify-between">
        <!-- Logo 左侧 -->
        <div class="flex items-center gap-2">
          <div class="text-xl font-bold">
            <span class="text-white">T</span>
            <span class="text-lime-400">●</span>
            <span class="text-white">skly</span>
          </div>
        </div>
        
        <!-- 右侧区域：导航 + 用户 -->
        <div class="flex items-center gap-8">
          <!-- 导航菜单 - 大圆形简约风格 -->
          <div class="flex items-center gap-6">
            <!-- Revenue -->
            <RouterLink
              :to="navItems[0].activePath"
              class="flex flex-col items-center gap-2 transition-all group"
            >
              <div 
                class="w-16 h-16 flex items-center justify-center rounded-full transition-all"
                :style="{ backgroundColor: isActive('/revenue') ? '#a855f7' : '#2a2a2a' }"
              >
                <svg class="w-8 h-8 stroke-2 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span class="text-xs text-gray-500">{{ navItems[0].name }}</span>
            </RouterLink>

            <!-- Documents -->
            <RouterLink
              :to="navItems[1].activePath"
              class="flex flex-col items-center gap-2 transition-all group"
            >
              <div 
                class="w-16 h-16 flex items-center justify-center rounded-full transition-all"
                :style="{ backgroundColor: isActive('/planning') ? '#3b82f6' : '#2a2a2a' }"
              >
                <svg class="w-8 h-8 stroke-2 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 17h6M9 13h6M9 9h6m-9 8h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span class="text-xs text-gray-500">{{ navItems[1].name }}</span>
            </RouterLink>

            <!-- Reports -->
            <RouterLink
              :to="navItems[2].activePath"
              class="flex flex-col items-center gap-2 transition-all group"
            >
              <div 
                class="w-16 h-16 flex items-center justify-center rounded-full transition-all"
                :style="{ backgroundColor: isActive('/reports') ? '#10b981' : '#2a2a2a' }"
              >
                <svg class="w-8 h-8 stroke-2 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span class="text-xs text-gray-500">{{ navItems[2].name }}</span>
            </RouterLink>

            <!-- Schedule - 激活时荧光绿色 -->
            <RouterLink
              :to="navItems[3].activePath"
              class="flex flex-col items-center gap-2 transition-all group"
            >
              <div 
                class="w-16 h-16 flex items-center justify-center rounded-full transition-all"
                :style="{ backgroundColor: isActive('/schedule') ? '#E7FF66' : '#2a2a2a' }"
              >
                <svg class="w-8 h-8 stroke-2 transition-colors" :class="isActive('/schedule') ? 'text-black' : 'text-white'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span class="text-xs text-gray-500">{{ navItems[3].name }}</span>
            </RouterLink>

            <!-- Tasks -->
            <RouterLink
              :to="navItems[4].activePath"
              class="flex flex-col items-center gap-2 transition-all group"
            >
              <div 
                class="w-16 h-16 flex items-center justify-center rounded-full transition-all"
                :style="{ backgroundColor: isActive('/tasks') ? '#fb923c' : '#2a2a2a' }"
              >
                <svg class="w-8 h-8 stroke-2 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span class="text-xs text-gray-500">{{ navItems[4].name }}</span>
            </RouterLink>
          </div>
          
          <!-- 用户头像 -->
          <RouterLink to="/profile" class="flex items-center gap-4 hover:opacity-80 transition">
            <img 
              :src="currentUser.avatar" 
              :alt="currentUser.name"
              class="w-14 h-14 rounded-full object-cover border-2 border-white/10"
            >
            <span class="text-sm font-medium text-gray-300">{{ currentUser.name }}</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

