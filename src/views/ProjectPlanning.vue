<script setup>
import { ref, computed } from 'vue'
import StatCard from '../components/StatCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import EmployeeList from '../components/EmployeeList.vue'
import DocumentList from '../components/DocumentList.vue'
import CalendarWidget from '../components/CalendarWidget.vue'
import EmployeeScheduleList from '../components/EmployeeScheduleList.vue'
import AiChat from '../components/AiChat.vue'
import p0 from '../assets/images/profile.png'
import p1 from '../assets/images/profile-1.png'
import p2 from '../assets/images/profile-2.png'
import p3 from '../assets/images/profile-3.png'
import p4 from '../assets/images/profile-4.png'
import p5 from '../assets/images/profile-5.png'

const activeModule = ref('overview') // 'overview' (54) or 'schedule' (84)
const currentView = ref('employee') // 'employee' or 'documents' (right sidebar)

const stats = ref([
  { id: 1, title: 'Project Schedule', count: 54, label: 'Projects', color: 'bg-[#3b6eff]', size: 'large', type: 'project' },
  { id: 2, title: 'Material Supplies', count: 37, label: 'suppliers', color: 'bg-[#1a1a1a]', size: 'small' },
  { id: 3, title: 'Employee Schedule', count: 84, label: 'Employee', color: 'bg-[#1a1a1a]', size: 'small' },
  { id: 4, title: 'Subcontract management', count: 44, label: 'Manager', color: 'bg-[#1a1a1a]', size: 'small' },
  { id: 5, title: 'Quality Management', count: 56, label: 'Manage', color: 'bg-[#1a1a1a]', size: 'small' }
])

const handleStatClick = (stat) => {
  // Only handle clicks for id 1 (Projects) and 3 (Employee)
  if (stat.id !== 1 && stat.id !== 3) return

  // Need to update the activeModule based on what was clicked
  // ID 1 (Project Schedule) -> Overview (Mindmap)
  // ID 3 (Employee Schedule) -> Schedule (Calendar List)
  if (stat.id === 1) {
      activeModule.value = 'overview'
  } else if (stat.id === 3) {
      activeModule.value = 'schedule'
  }

  // Reset all to default black
  stats.value.forEach(s => {
    s.color = 'bg-[#1a1a1a]'
  })

  // Set clicked one to blue
  const target = stats.value.find(s => s.id === stat.id)
  if (target) {
    target.color = 'bg-[#3b6eff]'
  }
}

const employees = ref([
  { id: 1, name: 'Emily Scot', role: 'completed', avatar: p1, progress: 100 },
  { id: 2, name: 'Jonny Smith', role: 'In progress', avatar: p2, progress: 85 },
  { id: 3, name: 'Sarah Connor', role: 'creative studio', avatar: p3, progress: 34 },
  { id: 4, name: 'Mike Ross', role: 'In progress', avatar: p4, progress: 60 },
  { id: 5, name: 'Jade Wang', role: 'In progress', avatar: p5, progress: 45 }
])
</script>

<template>
  <div class="w-full relative min-h-screen pb-32 bg-black overflow-hidden font-sans text-white">
    <!-- 页面标题 -->
    <h1 class="text-[4rem] leading-tight font-lufga font-normal mb-8 pl-8 pt-4">Visual Project<br>planning</h1>
    
    <div class="flex gap-5 items-start relative z-10 px-8">
      
      <!-- 左侧: 统计卡片区 -->
      <div class="flex flex-col items-start gap-[5px] transition-all duration-500 z-20 w-fit">
           <!-- 54 (Project) is Large -->
           <StatCard :data="stats[0]" @click="handleStatClick(stats[0])" />
           <div class="grid grid-cols-2 gap-[5px]">
             <StatCard :data="stats[1]" />
             <StatCard :data="stats[2]" @click="handleStatClick(stats[2])" />
           </div>
           <div class="grid grid-cols-2 gap-[5px]">
             <StatCard :data="stats[3]" />
             <StatCard :data="stats[4]" />
           </div>
      </div>
      
      <!-- 右侧主视图区域 -->
      <div class="flex-1 relative min-h-[800px]">
        
        <!-- === VIEW 1: MINDMAP / OVERVIEW === -->
        <div v-if="activeModule === 'overview'" class="w-full h-full relative animate-fade-in flex justify-start items-center pl-2">
            
            <!-- Main Centered Container -->
            <div class="relative w-[1200px] h-[800px] shrink-0">

                <!-- (1) Top Filter Bar -->
                <div class="absolute top-[-80px] left-0 flex gap-4 z-40">
                    <div class="flex items-center bg-[#1a1a1a] rounded-full p-1 pl-4 pr-1 border border-white/5">
                        <span class="text-xs text-gray-400 mr-2">sort</span>
                        <button class="px-4 py-2 text-xs font-medium text-white bg-[#2a2a2a] rounded-full hover:bg-[#333] transition">By deadline</button>
                        <button class="px-4 py-2 text-xs font-medium text-gray-400 hover:text-white transition">By completion status</button>
                    </div>
                    <div class="flex items-center bg-[#1a1a1a] rounded-full p-1 border border-white/5">
                        <button class="px-5 py-2 text-xs font-medium text-gray-400 hover:text-white transition">All</button>
                        <button class="px-5 py-2 text-xs font-medium text-gray-400 hover:text-white transition">My projects</button>
                    </div>
                </div>

                <!-- (2) High-Rise Card (White) -->
                <div class="absolute top-[120px] left-0 w-[460px] bg-[#f2f2f2] rounded-[48px] p-8 shadow-2xl z-10 text-black group hover:scale-[1.01] transition-transform duration-500">
                <!-- Badges -->
                <div class="flex items-center gap-3 mb-6">
                    <span class="w-3 h-3 rounded-full bg-gray-300"></span>
                    <div class="px-5 py-1.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-500">2 stages</div>
                </div>

                <div class="inline-block px-3 py-1 rounded-full bg-[#ff3b30] text-white text-[10px] font-bold mb-3 shadow-lg shadow-red-500/30">PO-5903</div>

                <h2 class="text-[56px] leading-[1] font-medium tracking-tight mb-1">High-Rise</h2>
                <div class="text-[22px] font-medium text-gray-500 mb-8 border-b-4 border-black inline-block pb-1">Residential Complex</div>

                <!-- Progress Bar -->
                <div class="w-full h-2.5 bg-gray-200 rounded-full mb-10 overflow-hidden relative">
                    <div class="absolute top-0 left-0 h-full w-[60%] bg-[#3b6eff] rounded-full"></div>
                </div>

                <!-- Bottom Row -->
                <div class="flex items-end justify-between">
                    <div class="flex gap-3">
                        <button class="w-14 h-14 rounded-full bg-[#3b6eff] text-white flex items-center justify-center hover:bg-blue-700 transition shadow-lg hover:scale-110">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                        <button class="w-14 h-14 rounded-full bg-[#3b6eff] text-white flex items-center justify-center hover:bg-blue-700 transition shadow-lg hover:scale-110">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </button>
                    </div>
                    <div class="font-bold text-gray-900 text-lg">Nov 25, 2023</div>
                </div>
                
                <!-- Floating Labels connected to White Card -->
                <div class="absolute -right-[120px] top-12 px-6 py-3 rounded-full bg-[#3b6eff] text-white text-sm font-medium shadow-xl z-0">
                    Procurement
                </div>
                <div class="absolute -right-[100px] top-52 px-6 py-3 rounded-full bg-[#333] text-white/80 text-sm font-medium shadow-xl z-0">
                    Construction
                </div>
            </div>

                <!-- (3) Design Card (Blue) - Floating Center/Right -->
                <div class="absolute top-[0px] left-[350px] w-[300px] bg-[#3b6eff] rounded-[42px] p-6 shadow-[0_20px_50px_rgba(59,110,255,0.3)] z-30 text-white transition-transform hover:-translate-y-2 duration-300">
                <div class="flex justify-between items-start mb-4">
                    <div class="px-4 py-1.5 rounded-full border border-white/40 text-xs font-light flex items-center gap-1.5 backdrop-blur-sm">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                        5 members
                    </div>
                </div>

                <h2 class="text-[56px] font-lufga font-light mb-[-2px] leading-[0.9] tracking-tight">Design</h2>
                <div class="flex items-baseline gap-1.5 mb-6 mt-1">
                    <span class="text-[40px] font-lufga font-light leading-none">2</span>
                    <span class="text-[16px] opacity-90 font-light tracking-wide">days left(Jun 23, 2023)</span>
                </div>

                <div class="w-full h-2.5 bg-black/20 rounded-full mb-8 overflow-hidden">
                    <div class="h-full bg-white w-[60%] rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]"></div>
                </div>

                <div class="flex items-center justify-between pl-1 relative">
                    <div class="flex -space-x-4 relative z-0">
                         <!-- Avatars scaled down slightly: w-12 h-12 -->
                        <img :src="p1" class="w-12 h-12 rounded-full border border-transparent object-cover z-0 grayscale-[0.2]">
                        <img :src="p2" class="w-12 h-12 rounded-full border border-transparent object-cover z-10 grayscale-[0.2]">
                        <img :src="p3" class="w-12 h-12 rounded-full border border-transparent object-cover z-20 grayscale-[0.2]">
                        <img :src="p4" class="w-12 h-12 rounded-full border border-transparent object-cover z-30 grayscale-[0.2]">
                        <img :src="p0" class="w-12 h-12 rounded-full border border-transparent object-cover z-40 grayscale-[0.2]">
                    </div>
                    <!-- Large Plus Button - Proportionally sized -->
                    <button class="absolute right-[-10px] bottom-[-10px] w-[68px] h-[68px] rounded-full bg-white text-black flex items-center justify-center text-[32px] font-light shadow-2xl hover:scale-105 transition z-50 border-[5px] border-[#3b6eff]">
                        +
                    </button>
                </div>
            </div>

                <!-- (4) Right Sidebar: Documents List -->
                <div class="absolute top-[0px] right-0 w-[400px] z-20">
                    <!-- Text-based Toggle Tabs -->
                    <div class="flex items-baseline gap-8 mb-2 px-6">
                        <button 
                            @click="currentView = 'employee'" 
                            class="text-[32px] font-lufga font-light transition-colors duration-300 leading-none" 
                            :class="currentView === 'employee' ? 'text-white' : 'text-[#444] hover:text-[#666]'"
                        >
                            employee
                        </button>
                        <button 
                            @click="currentView = 'documents'" 
                            class="text-[32px] font-lufga font-light transition-colors duration-300 leading-none" 
                            :class="currentView === 'documents' ? 'text-white' : 'text-[#444] hover:text-[#666]'"
                        >
                            documents
                        </button>
                    </div>
                    
                    <!-- Container for list -->
                    <div class="bg-[#0a0a0a]/50 border border-white/5 rounded-[40px] p-2 backdrop-blur-sm min-h-[600px]">
                        <DocumentList v-if="currentView === 'documents'" />
                        <EmployeeList v-else :employees="employees" />
                    </div>
                </div>

                <!-- (5) Abstract Connecting Lines (SVG) -->
                <svg class="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible">
                    <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#3b6eff" stop-opacity="1" />
                            <stop offset="100%" stop-color="#3b6eff" stop-opacity="0.3" />
                        </linearGradient>
                    </defs>

                    <!-- Connection Lines -->
                    <!-- Start Point: Right edge of Design Card ~ (x=660, y=180) -->
                    
                    <!-- Line 1 to Emily (top) -->
                    <path d="M660 180 C 730 180, 730 40, 800 40" fill="none" stroke="#3b6eff" stroke-width="1.5" opacity="0.6" />
                    <!-- Line 2 to Jonny -->
                    <path d="M660 180 C 730 180, 730 110, 800 110" fill="none" stroke="#3b6eff" stroke-width="1.5" opacity="0.6" />
                    <!-- Line 3 to Sarah (Expanded - Active) -->
                    <path d="M660 180 C 730 180, 730 250, 800 250" fill="none" stroke="#3b6eff" stroke-width="3" /> 
                    <!-- Line 4 to Mike -->
                    <path d="M660 180 C 730 180, 730 440, 800 440" fill="none" stroke="#3b6eff" stroke-width="1.5" opacity="0.6" />
                    <!-- Line 5 to Jade -->
                    <path d="M660 180 C 730 180, 730 510, 800 510" fill="none" stroke="#3b6eff" stroke-width="1.5" opacity="0.6" />
                </svg>

            </div> <!-- End Centered Container -->
        </div>

        <!-- === VIEW 2: SCHEDULE / CALENDAR === -->
        <div v-else class="w-full h-full animate-fade-in flex flex-col md:flex-row gap-8 p-1">
            <!-- Center: Employee Schedule List -->
            <div class="flex-none w-[420px]">
                <EmployeeScheduleList />
            </div>

            <!-- Right: Calendar -->
            <div class="flex-1 min-w-0">
                <CalendarWidget />
            </div>
        </div>

      </div>
    </div>
    
    <!-- AI 聊天组件 -->
    <AiChat />
    
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}
.animate-fade-in-up {
  animation: fadeInUp 0.4s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
