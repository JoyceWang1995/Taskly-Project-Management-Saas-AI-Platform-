<script setup>
import { ref } from 'vue'
import p0 from '../assets/images/profile.png'
import p1 from '../assets/images/profile-1.png'
import p2 from '../assets/images/profile-2.png'
import p3 from '../assets/images/profile-3.png'
import p4 from '../assets/images/profile-4.png'

const employees = ref([
    { id: 1, name: 'Sara Simpson', role: 'architect', progress: 54, avatar: p1 },
    { id: 2, name: 'Jonny Smith', role: 'civil engineer', progress: 68, avatar: p2, isInteracting: true },
    { id: 3, name: 'kacper antoniewicz', role: 'senior architect', progress: 0, avatar: p3, isExpanded: true },
    { id: 4, name: 'Emily Scot', role: 'electrical engineer', progress: 31, avatar: p0 },
    { id: 5, name: 'Jade Wang', role: 'architect', progress: 79, avatar: p4 },
])

</script>

<template>
    <div class="flex flex-col gap-6 w-full max-w-[400px]">
        <!-- Filter Pills -->
        <div class="flex gap-2 mb-4">
             <div class="flex items-center bg-[#1a1a1a] rounded-full px-4 py-2 border border-white/5">
                <span class="text-xs text-gray-400 mr-2">sort</span>
                <span class="text-xs text-gray-300">By department</span>
                <span class="mx-2 text-gray-600">|</span>
                <span class="text-xs text-gray-500">By profession</span>
             </div>
        </div>

        <div v-for="emp in employees" :key="emp.id" class="relative">
            <!-- Normal Card -->
            <div v-if="!emp.isExpanded" class="flex items-center gap-4 bg-[#1a1a1a] p-4 rounded-[2rem] border border-white/5 relative group cursor-pointer hover:bg-white/5 transition">
                <img :src="emp.avatar" class="w-12 h-12 rounded-full object-cover">
                <div>
                     <div class="text-lg font-medium text-white leading-tight mb-0.5">{{ emp.name }}</div>
                     <div class="text-xs text-gray-500">{{ emp.role }}</div>
                </div>
                <!-- Progress Circle -->
                <div class="ml-auto relative w-12 h-12 flex items-center justify-center">
                     <svg class="w-full h-full -rotate-90">
                         <circle cx="24" cy="24" r="20" stroke="#333" stroke-width="4" fill="none" />
                         <circle cx="24" cy="24" r="20" :stroke="emp.progress > 50 ? '#3b82f6' : '#fff'" stroke-width="4" fill="none" :stroke-dasharray="125" :stroke-dashoffset="125 - (125 * emp.progress) / 100" stroke-linecap="round" />
                     </svg>
                     <span class="text-xs font-bold absolute">{{ emp.progress }}%</span>
                </div>

                <!-- Interaction Menu (Jonny) -->
                <div v-if="emp.isInteracting" class="absolute -right-48 top-0 z-50 w-48 bg-[#3b6eff]/60 backdrop-blur-xl rounded-[20px] p-2 border border-blue-400/30 animate-fade-in shadow-2xl">
                    <div class="flex flex-col gap-1">
                        <button class="flex items-center gap-3 w-full px-4 py-3 hover:bg-white/10 rounded-xl text-sm text-white/90 transition">
                            Send email
                        </button>
                        <button class="flex items-center gap-3 w-full px-4 py-3 hover:bg-white/10 rounded-xl text-sm text-white/90 transition">
                            Send files
                        </button>
                        <button class="flex items-center gap-2 w-full px-2 py-2 mt-1 bg-white/20 rounded-xl text-sm text-white transition hover:bg-white/30 backdrop-blur-md border border-white/10">
                            <div class="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">×</div>
                            <span class="font-medium">Assign task</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Expanded Card (Kacper) -->
            <div v-else class="bg-[#f0f0f0] text-black p-6 rounded-[2.5rem] relative">
                 <div class="flex items-center gap-4 mb-6">
                    <img :src="emp.avatar" class="w-14 h-14 rounded-full object-cover pointer-events-none sticky">
                    <div>
                        <div class="text-xl font-bold leading-tight">{{ emp.name }}</div>
                        <div class="text-sm text-gray-500">{{ emp.role }}</div>
                    </div>
                 </div>
                 
                 <div class="space-y-1 mb-2">
                    <div class="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-2">key skillset</div>
                    <div class="text-2xl font-medium leading-none tracking-tight">design presentation</div>
                    <div class="text-2xl font-medium leading-none tracking-tight">historical reservation</div>
                 </div>
            </div>
        </div>
    </div>
</template>
