<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const colorClasses = {
  red: 'bg-red-500',
  blue: 'bg-blue-600',
  orange: 'bg-orange-500',
  green: 'bg-green-500'
}
</script>

<template>
  <div class="relative bg-white/5 rounded-3xl p-6 hover:bg-white/8 transition-all cursor-pointer group">
    <!-- 状态指示器 -->
    <div class="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
      <div class="w-3 h-3 rounded-full" :class="colorClasses.red"></div>
      <div class="w-3 h-3 rounded-full" :class="colorClasses.orange"></div>
      <div class="w-3 h-3 rounded-full bg-yellow-400"></div>
    </div>
    
    <div class="ml-8">
      <div class="flex items-start justify-between mb-4">
        <div>
          <!-- 阶段标签 -->
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs mb-3">
            <span>{{ project.stage }}</span>
          </div>
          
          <!-- 项目名称 -->
          <h3 class="text-2xl font-semibold mb-1">{{ project.name }}</h3>
          <p class="text-sm text-gray-400">{{ project.subtitle }}</p>
        </div>
        
        <!-- 编辑按钮 -->
        <button class="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition opacity-0 group-hover:opacity-100">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      </div>
      
      <!-- 底部区域 -->
      <div class="flex items-center justify-between">
        <!-- 用户头像组 -->
        <div class="flex -space-x-2" v-if="project.users && project.users.length">
          <img 
            v-for="(user, index) in project.users.slice(0, 4)" 
            :key="index"
            :src="user" 
            class="w-8 h-8 rounded-full border-2 border-black object-cover"
            :alt="`User ${index + 1}`"
          >
          <button class="w-8 h-8 rounded-full bg-white/20 border-2 border-black flex items-center justify-center text-sm hover:bg-white/30 transition">
            +
          </button>
        </div>
        
        <!-- 日期或状态按钮 -->
        <div class="flex items-center gap-3">
          <button 
            v-if="project.stage === 'Design'"
            class="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 transition text-sm font-medium"
          >
            People field
          </button>
          
          <button 
            class="px-4 py-2 rounded-full glass-effect-sm transition text-sm"
            :class="project.status === 'in-progress' ? 'bg-white/10' : 'bg-white/5'"
          >
            {{ project.status === 'in-progress' ? 'Construction' : project.stage }}
          </button>
          
          <div v-if="project.date" class="text-sm text-gray-400">
            {{ project.date }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
