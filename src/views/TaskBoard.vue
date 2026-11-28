<script setup>
import { ref } from 'vue'
import TaskCard from '../components/TaskCard.vue'
import TimelineBar from '../components/TimelineBar.vue'

const viewMode = ref('grid') // 'grid', 'column', 'calendar'

const columns = [
  {
    id: 'todo',
    title: 'to do',
    count: 2,
    color: 'red',
    tasks: [
      {
        id: 1,
        user: { name: 'John Scot', role: 'Client', avatar: 'https://i.pravatar.cc/150?img=1' },
        title: 'Material confirm call',
        time: '13:00-14:00 · Nov. 29, 2023',
        dueIn: '6 days',
        location: 'Huawei Shanghai Office',
        locationColor: 'red'
      },
      {
        id: 2,
        user: { name: 'Jade Wang', role: 'Project manager', avatar: 'https://i.pravatar.cc/150?img=5' },
        title: 'interior designers meeting',
        time: '11:00-12:00 · Nov. 29, 2023',
        dueIn: '6 days',
        location: 'ByteDance headquarters',
        locationColor: 'orange'
      }
    ]
  },
  {
    id: 'progress',
    title: 'in progress',
    count: 2,
    color: 'green',
    tasks: [
      {
        id: 3,
        user: { name: 'Sara Simpson', role: 'architect', avatar: 'https://i.pravatar.cc/150?img=3' },
        title: 'Send Detailed Design',
        date: 'Nov 28, 2023',
        dueIn: '5 days',
        highlighted: true,
        actions: ['select a project', 'send']
      },
      {
        id: 4,
        users: [
          'https://i.pravatar.cc/150?img=4',
          'https://i.pravatar.cc/150?img=5',
          'https://i.pravatar.cc/150?img=6'
        ],
        title: 'Client workshop',
        time: '16:00 · Nov. 28, 2023',
        dueIn: '5 days',
        location: 'ByteDance headquarters',
        locationColor: 'orange',
        meetingNote: '• old meeting room'
      }
    ]
  },
  {
    id: 'review',
    title: 'review',
    count: 2,
    color: 'blue',
    tasks: [
      {
        id: 5,
        users: [
          'https://i.pravatar.cc/150?img=7',
          'https://i.pravatar.cc/150?img=8'
        ],
        title: 'Feasibility report',
        time: '15:00 · Nov. 22, 2023',
        location: 'Shanghai Center Renovation',
        locationColor: 'green'
      },
      {
        id: 6,
        users: [
          'https://i.pravatar.cc/150?img=9',
          'https://i.pravatar.cc/150?img=10',
          'https://i.pravatar.cc/150?img=11'
        ],
        title: 'Elevation drawings',
        time: '15:00 · Nov. 31, 2023',
        location: 'Huawei Shanghai Office',
        locationColor: 'red'
      }
    ]
  },
  {
    id: 'completed',
    title: 'completed',
    count: 3,
    color: 'orange',
    tasks: [
      {
        id: 7,
        users: [
          'https://i.pravatar.cc/150?img=12',
          'https://i.pravatar.cc/150?img=13'
        ],
        title: 'Design presentation',
        time: '15:00 · Nov. 31, 2023',
        location: 'Huawei Shanghai Office',
        locationColor: 'red'
      },
      {
        id: 8,
        user: { avatar: 'https://i.pravatar.cc/150?img=14' },
        title: 'Drawing Modification',
        time: '15:00 · Nov. 31, 2023',
        location: 'Hehai hospital',
        locationColor: 'purple'
      },
      {
        id: 9,
        users: [
          'https://i.pravatar.cc/150?img=15',
          'https://i.pravatar.cc/150?img=16'
        ],
        title: 'Architectural rendering',
        time: '13:00-14:00 · Nov. 21, 2023',
        location: 'Shanghai Center Renovation',
        locationColor: 'green'
      }
    ]
  }
]
</script>

<template>
  <div class="w-full">
    <!-- 页面头部 -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-4">
        <!-- 返回按钮 -->
        <button class="w-10 h-10 rounded-full bg-[#1e1e1e] flex items-center justify-center text-white hover:bg-[#252525] transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 class="text-[40px] font-lufga font-normal leading-none mb-1">Task board</h1>
        
        <!-- 搜索框 (加回) -->
        <div class="ml-8 flex items-center gap-3 px-5 py-3 rounded-full bg-[#1e1e1e] w-[320px] group focus-within:ring-1 ring-white/10">
          <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search..."
            class="bg-transparent border-none outline-none text-white placeholder-gray-500 w-full text-base"
          >
        </div>
      </div>
      
      <div class="flex items-center gap-6">
        <!-- 视图切换 - 极简风格 -->
        <div class="flex items-center gap-4">
          <button 
            @click="viewMode = 'grid'"
            class="group flex items-center gap-2 transition-colors"
            :class="viewMode === 'grid' ? 'text-white' : 'text-gray-500 hover:text-white'"
          >
            <div class="w-5 h-5 border border-current rounded flex flex-wrap gap-0.5 p-0.5">
              <div class="w-1.5 h-1.5 bg-current rounded-[1px]"></div>
              <div class="w-1.5 h-1.5 bg-current rounded-[1px]"></div>
              <div class="w-1.5 h-1.5 bg-current rounded-[1px]"></div>
              <div class="w-1.5 h-1.5 bg-current rounded-[1px]"></div>
            </div>
            <span class="text-sm">Grid</span>
          </button>

          <button 
            @click="viewMode = 'column'"
            class="group flex items-center gap-2 transition-colors"
            :class="viewMode === 'column' ? 'text-white' : 'text-gray-500 hover:text-white'"
          >
            <div class="w-5 h-5 border border-current rounded flex gap-0.5 p-0.5">
              <div class="w-1 h-3.5 bg-current rounded-[1px]"></div>
              <div class="w-1 h-3.5 bg-current rounded-[1px]"></div>
            </div>
            <span class="text-sm">Column</span>
          </button>
          
          <button 
            @click="viewMode = 'calendar'"
            class="group flex items-center gap-2 transition-colors"
            :class="viewMode === 'calendar' ? 'text-white' : 'text-gray-500 hover:text-white'"
          >
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke-width="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke-width="2"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke-width="2"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke-width="2"/>
            </svg>
            <span class="text-sm">Calendar</span>
          </button>
        </div>
        
        <!-- 添加按钮 -->
        <button class="px-6 py-2.5 rounded-full bg-[#E7FF66] text-black text-sm font-medium hover:bg-[#dcefb0] transition flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add block
        </button>
      </div>
    </div>
    
    <!-- 看板列 -->
    <div class="grid grid-cols-4 gap-4 mb-6">
      <div 
        v-for="column in columns" 
        :key="column.id"
        class="flex flex-col gap-4 bg-[#0B0B0B] rounded-[48px] p-3 pb-6 h-fit"
      >
        <!-- 列头 -->
        <div class="flex items-center justify-between px-3 mt-4 mb-2">
          <div class="flex items-center gap-3">
            <div 
              class="w-4 h-4 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]"
              :class="{
                'bg-[#FF3B30]': column.color === 'red',
                'bg-[#34C759]': column.color === 'green',
                'bg-[#3b6eff]': column.color === 'blue',
                'bg-[#FF9500]': column.color === 'orange'
              }"
            ></div>
            <span class="text-[19px] font-normal tracking-wide text-white">{{ column.title }}({{ column.count }})</span>
          </div>
          <div class="flex items-center gap-2 text-gray-400">
            <button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
            </button>
            <button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
            </button>
          </div>
        </div>
        
        <!-- 任务卡片列表 -->
        <div class="space-y-3">
          <TaskCard 
            v-for="task in column.tasks" 
            :key="task.id"
            :task="task"
          />
        </div>
      </div>
    </div>
    
    <!-- 底部时间轴 -->
    <TimelineBar />
  </div>
</template>
