<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const isLarge = computed(() => props.data.size === 'large')
const isBlue = computed(() => props.data.color === 'blue')
</script>

<template>
  <div 
    class="relative overflow-hidden rounded-[32px] p-6 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-2xl group flex flex-col justify-between"
    :class="[
      isLarge ? 'w-[321px] h-[178px]' : 'w-[158px] h-[178px]',
      data.color || 'bg-[#1a1a1a]'
    ]"
  >
    <!-- Top Row: Title + Arrow -->
    <div class="flex items-start justify-between w-full relative z-10">
      <div 
        class="text-[15px] font-lufga text-white/90 leading-tight tracking-wide"
        :class="isLarge ? 'w-24' : 'max-w-[80%]'"
      >
        {{ data.title }}
      </div>
      
      <!-- Custom Arrow Icon (No Box) -->
      <div class="opacity-70 group-hover:opacity-100 transition mt-[-4px] mr-[-4px]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 17L17 7M17 7H7M17 7V17" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>
    
    <!-- Bottom Stats Area -->
    <div class="relative z-10 w-full">
      <div class="font-lufga font-light leading-none tracking-tight text-white/95 text-[3.8rem] mb-1">
        {{ data.count }}
      </div>
      
      <!-- Label -->
      <div class="text-sm text-white/60 font-medium">{{ data.label }}</div>
    </div>

    <!-- Optional: Subtle shine effect -->
    <div class="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none opacity-50"></div>
  </div>
</template>
