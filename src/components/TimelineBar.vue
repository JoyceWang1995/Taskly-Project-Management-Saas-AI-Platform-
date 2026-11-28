<script setup>
import { ref } from 'vue'

const schedules = ref([
  {
    id: 1,
    users: ['https://i.pravatar.cc/150?u=a', 'https://i.pravatar.cc/150?u=b'],
    title: 'James & Emily', 
    time: '2:00 pm'
  },
  {
    id: 2,
    users: [],
    username: 'charles',
    time: '3:00 pm',
    icon: '📊'
  },
  {
    id: 3,
    users: ['https://i.pravatar.cc/150?u=c', 'https://i.pravatar.cc/150?u=d'],
    time: '3:00 pm',
    tag: 'Review'
  }
])
</script>

<template>
  <div class="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-[900px] px-4">
    <!-- 主容器: 双色胶囊 -->
    <div class="flex h-[72px] rounded-full overflow-hidden shadow-2xl">
      
      <!-- 左侧白色区域: 日程标题 + 日期 -->
      <div class="w-[340px] bg-white flex items-center px-1 pl-8 shrink-0 relative z-10">
        <span class="text-base font-semibold mr-auto text-black">Your Schedule</span>
        
        <!-- 日期块 -->
        <div class="flex items-center gap-3 px-2 py-1.5 mr-6">
          <div class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke-width="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke-width="2"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke-width="2"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke-width="2"/>
            </svg>
          </div>
          <div class="flex flex-col leading-tight">
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wide">TODAY</span>
            <span class="text-sm font-bold text-black">28 March</span>
          </div>
        </div>
        
        <!-- 白色与黄绿色的倾斜连接 (可选, 这里直接用直切或者圆切) -->
        <!-- 如果需要像图里那样的自然过渡，其实直切也可以，因为父容器圆角 -->
      </div>
      
      <!-- 右侧黄绿区域: 人员时间轴 -->
      <div class="flex-1 bg-[#E7FF66] flex items-center px-4 gap-4 overflow-x-auto no-scrollbar relative">
        
        <!-- James & Emily -->
        <div class="flex items-center gap-3 bg-white/40 rounded-full pl-1.5 pr-5 py-1.5 backdrop-blur-sm cursor-pointer hover:bg-white/60 transition">
          <div class="flex -space-x-3">
            <img src="https://i.pravatar.cc/150?u=1" class="w-10 h-10 rounded-full border-[3px] border-[#E7FF66]" />
            <img src="https://i.pravatar.cc/150?u=2" class="w-10 h-10 rounded-full border-[3px] border-[#E7FF66]" />
          </div>
          <div class="flex flex-col leading-none gap-0.5">
            <span class="text-[11px] font-bold text-black">James & Emily</span>
            <span class="text-[11px] text-black/60 font-medium">2:00 pm</span>
          </div>
        </div>

        <!-- 竖线分隔 -->
        <div class="w-px h-8 bg-black/10 mx-2"></div>

        <!-- Charles -->
        <div class="flex items-center gap-3 cursor-pointer group">
           <div class="text-sm font-bold text-black group-hover:opacity-70">charles</div>
           <div class="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center text-lg group-hover:bg-white/60 transition shadow-sm">
             📊
           </div>
           <div class="flex flex-col leading-none text-right gap-0.5">
             <span class="text-[11px] text-black/60 font-medium">3:00</span>
             <span class="text-[11px] text-black/60 font-medium">pm</span>
           </div>
        </div>
        
        <!-- Next Group -->
        <div class="flex items-center gap-3 bg-white/40 rounded-full pl-1.5 pr-5 py-1.5 backdrop-blur-sm ml-4 cursor-pointer hover:bg-white/60 transition">
          <div class="flex -space-x-3">
             <img src="https://i.pravatar.cc/150?u=5" class="w-10 h-10 rounded-full border-[3px] border-[#E7FF66]" />
             <img src="https://i.pravatar.cc/150?u=8" class="w-10 h-10 rounded-full border-[3px] border-[#E7FF66]" />
          </div>
          <div class="flex flex-col leading-none gap-0.5">
             <span class="text-[11px] font-bold text-black">3:00 pm</span>
             <div class="flex items-center gap-1">
               <span class="w-2 h-2 rounded-full bg-purple-500 inline-block"></span>
               <span class="text-[10px] text-black/60 font-medium">Review</span>
             </div>
          </div>
        </div>
        
        <!-- 关闭按钮 -->
        <button class="absolute right-6 w-8 h-8 flex items-center justify-center text-black/40 hover:text-black hover:bg-black/10 rounded-full transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

      </div>
    </div>
  </div>
</template>
