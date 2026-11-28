<script setup>
import p0 from '../assets/images/profile.png'
import p1 from '../assets/images/profile-1.png'
import p2 from '../assets/images/profile-2.png'
import p3 from '../assets/images/profile-3.png'
import p4 from '../assets/images/profile-4.png'

const team1 = [p0, p1, p2]
const team2 = [p3, p4, p0]
const team3 = [p1, p3, p2]

const documents = [
  {
    id: 1,
    name: '#6 Elevation design',
    date: '2023.12.02',
    team: team1,
    status: 'normal'
  },
  {
    id: 2,
    name: '#6 staircase detail drawing',
    date: '2023.12.02',
    team: team2,
    status: 'normal'
  },
  {
    id: 3, // Blue highlighted
    name: '#5 Section',
    date: '2023.12.08',
    team: team3,
    status: 'active'
  },
  {
    id: 4,
    name: '#6 Elevation design',
    date: '2023.12.02',
    type: 'RVT',
    team: team1,
    status: 'normal'
  },
  {
    id: 5,
    name: '#6 Elevation design',
    date: '2023.12.02',
    type: 'RVT',
    team: team2,
    status: 'normal'
  },
  {
    id: 6,
    name: '#6 Elevation design',
    date: '2023.12.02',
    type: 'RVT',
    team: team3,
    status: 'normal'
  }
]
</script>

<template>
  <div class="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
    <div 
      v-for="doc in documents" 
      :key="doc.id"
      class="flex items-center gap-3 p-2 pr-4 rounded-[40px] transition-all cursor-pointer group relative overflow-hidden"
      :class="doc.status === 'active' ? 'bg-[#3b6eff] text-white' : 'bg-[#1a1a1a] text-white hover:bg-[#252525]'"
    >
      <!-- 用户头像 (堆叠) -->
      <div class="pl-1 flex -space-x-6 items-center">
         <div v-for="(img, idx) in doc.team" :key="idx" 
              class="relative rounded-full transition-transform hover:scale-110 hover:z-50"
              :class="{'z-30': idx===0, 'z-20': idx===1, 'z-10': idx===2}"
         >
            <img 
              :src="img" 
              class="w-[52px] h-[52px] rounded-full border-2 border-[#1a1a1a] object-cover"
              :class="doc.status === 'active' ? 'border-[#3b6eff]' : 'border-[#1a1a1a]'"
            >
         </div>
      </div>
      
      <!-- 信息区域 -->
      <div class="flex-1 min-w-0 pl-1">
        <div class="text-[13px] font-semibold truncate leading-tight mb-0.5">{{ doc.name }}</div>
        <div class="text-[11px] opacity-60">{{ doc.date }}</div>
      </div>
      
      <!-- Active 状态下显示 share / delete 按钮组 -->
      <div v-if="doc.status === 'active'" class="flex items-center gap-1">
         <div class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#608aff] text-white/90">DWG</div>
         <div class="h-6 w-px bg-white/20 mx-1"></div>
         <button class="flex flex-col items-center gap-0.5 text-[9px] opacity-80 hover:opacity-100">
           <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
           share
         </button>
         <button class="flex flex-col items-center gap-0.5 text-[9px] opacity-80 hover:opacity-100 ml-1">
           <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
           delete
         </button>
      </div>

      <!-- Normal 状态 -->
      <template v-else>
        <!-- Type Tag -->
        <div 
            class="px-3 py-1 rounded-full text-[10px] font-bold border"
            :class="doc.type === 'RVT' ? 'bg-[#e36a28] border-[#e36a28] text-white' : 'bg-[#3b6eff] border-[#3b6eff] text-white'"
        >
            {{ doc.type || 'DWG' }}
        </div>
        
        <!-- 箭头 -->
        <div class="text-white/40">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
        </div>
      </template>
    </div>
  </div>
</template>
