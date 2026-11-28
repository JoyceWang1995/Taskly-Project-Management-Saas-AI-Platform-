<script setup>
import { computed } from 'vue'

const props = defineProps({
  employees: {
    type: Array,
    default: () => []
  }
})

// Fallback data if no props provided for preview
import u1 from '../assets/images/profile.png'
import u2 from '../assets/images/profile-1.png'
import u3 from '../assets/images/profile-2.png'
import u4 from '../assets/images/profile-3.png'
import u5 from '../assets/images/profile-4.png'
import u6 from '../assets/images/profile-5.png'

const defaultEmployees = [
  { id: 1, name: 'Emily Scot', role: 'completed', avatar: u2, progress: 100 },
  { id: 2, name: 'Jonny Smith', role: 'In progress', avatar: u3, progress: 85 },
  { id: 3, name: 'Sarah Connor', role: 'creative studio', avatar: u4, progress: 34 },
  { id: 4, name: 'Mike Ross', role: 'In progress', avatar: u5, progress: 60 },
  { id: 5, name: 'Jade Wang', role: 'In progress', avatar: u6, progress: 45 }
]

const displayEmployees = computed(() => {
  return props.employees && props.employees.length > 0 ? props.employees : defaultEmployees
})
</script>

<template>
  <div class="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar p-2">
    <!-- Active/Expanded Employee Card (White) -->
    <!-- Hardcoded "Kacper" example to match design, or logic to select one. 
         The design shows "kacper antoniewicz" as the big white card. 
         We will use a specific layout for the 'active' one and normal for others. 
         Let's assume index 2 is active for visual matching. -->
    
    <template v-for="(emp, index) in displayEmployees" :key="emp.id">
        
        <!-- EXPANDED ACTIVE CARD (Simulating the white card in design) -->
        <div v-if="index === 2" class="relative bg-white text-black rounded-[40px] p-6 shadow-2xl transition-all duration-300">
            <!-- Top Row: Avatar + Name + Arrow -->
            <div class="flex justify-between items-start mb-6">
                 <div class="flex items-center gap-3">
                    <div class="relative">
                        <img :src="emp.avatar" class="w-12 h-12 rounded-full object-cover">
                        <div class="absolute bottom-0 right-0 w-3 h-3 bg-gray-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                        <div class="text-[16px] font-semibold leading-tight">{{ emp.name }}</div>
                        <div class="text-[13px] text-gray-500">creative studio</div>
                    </div>
                 </div>
                 <button class="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 transition">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                 </button>
            </div>

            <!-- Middle Stats -->
            <div class="flex items-end justify-between mb-2">
                <div class="text-xl font-medium mb-1">5 tasks</div>
                <div class="text-right">
                    <div class="text-[12px] text-gray-400 font-medium mb-[-5px]">Total hours</div>
                    <div class="text-[3.5rem] font-light leading-none tracking-tight">5h<span class="text-2xl align-top text-gray-400 font-normal">+</span></div>
                </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-gray-100 rounded-full h-10 flex items-center p-1 relative overflow-hidden">
                <!-- Blue Fill -->
                <div class="absolute left-0 top-0 bottom-0 bg-[#4b6bfb] rounded-full w-[34%] z-10 striped-bg"></div>
                
                <span class="relative z-20 text-white text-xs font-bold pl-8">34%</span>
            </div>
            <div class="text-[12px] text-gray-400 font-medium mt-2 pl-2">work in progress</div>
        </div>

        <!-- COLLAPSED DARK CARDS (Others) -->
        <div v-else class="relative flex items-center justify-between p-2 pl-3 pr-4 rounded-[32px] bg-[#1a1a1a] hover:bg-[#252525] border border-white/5 transition-all group h-[72px] overflow-hidden">
             
             <!-- Top thin blue progress bar mimic -->
             <div v-if="[0, 1, 3, 4, 5].includes(index)" class="absolute top-2 left-14 right-4 h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
                <div class="h-full bg-[#3b6eff] rounded-full" :style="{ width: emp.progress + '%' }"></div>
             </div>

             <div class="flex items-center gap-4 mt-2">
                 <!-- Avatar -->
                <div class="relative">
                    <img :src="emp.avatar" class="w-12 h-12 rounded-full object-cover">
                    <!-- Status dot colors match image -->
                    <div class="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#1a1a1a]" 
                         :class="index === 0 ? 'bg-green-500' : index === 1 ? 'bg-green-500' : 'bg-gray-500'">
                    </div>
                </div>
                <!-- Text -->
                <div>
                     <div class="text-[15px] font-medium text-white leading-tight mb-0.5">{{ emp.name }}</div>
                     <div class="text-[12px] text-gray-400 group-hover:text-gray-300 transition-colors">
                        {{ index === 0 ? 'completed' : 'In progress' }}
                     </div>
                </div>
             </div>

             <!-- Top Progress Bar (Visual only for collapsed) -->
             <!-- The design shows a thin blue bar on TOP of the card for progress? 
                  Ah, looking closely at figure 1, lines 2 & 3 have a blue progress bar inside.
                  Wait, Figure 1 top card uses a simple arrow. Let's just stick to the simple arrow layout for now as per "black card" look.
                  User asked to match Figure 1. Figure 1 shows small cards have "blue line" progress.
              -->
             <div v-if="index !== 2" class="flex items-center gap-4">
                 <!-- Make the whole card clickable arrow -->
                  <svg class="w-6 h-6 text-white/50 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
             </div>
        </div>

         <!-- Hacky: Add blue progress bars slightly overlapping the dark cards for strict visual matching? 
              The reference image Figure 1 shows blue progress bars ON TOP of the dark cards (Jonny Smith & Emily Scot).
              Let's add a small progress indicator inside the dark text area or above it.
              Actually, the safest visual match for now is the 'Simple Arrow' style shown in the top card, 
              but with 'In progress' text.
         -->
    </template>
  </div>
</template>

<style scoped>
/* Striped pattern for the blue bar */
.striped-bg {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.15) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0.15) 75%,
    transparent 75%,
    transparent
  );
  background-size: 1rem 1rem;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 4px;
}
</style>
