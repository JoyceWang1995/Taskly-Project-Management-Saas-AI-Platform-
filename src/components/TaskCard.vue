<script setup>
const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const locationColors = {
  red: 'bg-[#FF3B30] text-white',
  orange: 'bg-[#FF9500] text-white',
  green: 'bg-[#34C759] text-white',
  purple: 'bg-[#AF52DE] text-white'
}
</script>

<template>
  <div 
    class="relative transition-all cursor-pointer group min-h-[220px] flex flex-col justify-between overflow-hidden"
    :class="task.highlighted 
      ? 'p-6 rounded-tl-[32px] rounded-bl-[32px] rounded-br-[32px] rounded-tr-none bg-[#E7FF66] text-black w-full' 
      : 'p-6 rounded-tl-[32px] rounded-bl-[32px] rounded-br-[32px] rounded-tr-none bg-[#1e1e1e] text-white hover:bg-[#252525] w-full'"
  >
    <!-- 
      "Gap-Fillet" Cutout:
      Scaled up to provide breathing room (gap) around the button.
    -->
    <svg 
      class="absolute -top-[0.5px] -right-[0.5px] w-[7rem] h-[7rem] z-10 pointer-events-none text-[#0B0B0B]" 
      viewBox="0 0 100 100" 
      fill="currentColor"
      preserveAspectRatio="none"
    >
       <!-- Black Mask -->
       <path d="M 0 0 Q 30 0 30 30 A 40 40 0 0 0 70 70 Q 100 70 100 100 L 100 0 Z" />
       
       <!-- Subtle Edge Highlight -->
       <path d="M 0 0 Q 30 0 30 30 A 40 40 0 0 0 70 70 Q 100 70 100 100" fill="none" stroke="white" stroke-opacity="0.1" stroke-width="1.5" />
    </svg>

    <!-- Edit Button (Floating with Gap) -->
    <!-- Position adjusted to center within the larger cutout void -->
    <button 
      class="absolute top-4 right-4 z-20 w-[3.25rem] h-[3.25rem] flex items-center justify-center rounded-full bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <!-- Group to nudge content for visual centering -->
        <g transform="translate(2, -1)">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 21h10" />
        </g>
      </svg>
    </button>
    
    <!-- 1. Header: Avatar & User Info -->
    <div class="flex items-center gap-3 mb-6 relative z-10 w-[65%]">
      <!-- Single User -->
      <div v-if="task.user" class="flex items-center gap-3">
        <img 
          :src="task.user.avatar" 
          class="w-12 h-12 rounded-full object-cover"
          :class="task.highlighted ? '' : 'ring-2 ring-[#2a2a2a]'"
        >
        <div>
          <div class="text-[17px] font-semibold leading-tight mb-0.5" :class="task.highlighted ? 'text-black' : 'text-white'">
            {{ task.user.name }}
          </div>
          <div class="text-[13px]" :class="task.highlighted ? 'text-black/70' : 'text-gray-500'">
            {{ task.user.role }}
          </div>
        </div>
      </div>
      
      <!-- Multiple Users -->
      <div v-else-if="task.users" class="flex -space-x-3 pl-1">
        <img 
          v-for="(user, index) in task.users" 
          :key="index"
          :src="user" 
          class="w-10 h-10 rounded-full border-2 object-cover"
          :class="task.highlighted ? 'border-[#E7FF66]' : 'border-[#1e1e1e]'"
        >
      </div>
    </div>
    
    <!-- 2. Task Title -->
    <h3 
      class="text-[26px] font-medium leading-[1.1] mb-6 tracking-tight relative z-10"
      :class="task.highlighted ? 'text-black' : 'text-white'"
    >
      {{ task.title }}
    </h3>
    
    <!-- 3. Due Date & Count -->
    <div class="mb-8 pl-1 relative z-10">
       <div class="text-[13px] font-medium mb-1" :class="task.highlighted ? 'text-black/60' : 'text-gray-500'">
         {{ task.time || task.date || 'Nov 28, 2023' }}
       </div>
       <div class="flex items-baseline gap-2">
         <span class="text-base" :class="task.highlighted ? 'text-black/60' : 'text-gray-500'">in</span>
         <span 
           class="text-[46px] font-normal leading-none translate-y-2 font-lufga"
           :class="task.highlighted ? 'text-black' : 'text-white'"
         >
            {{ (task.dueIn || '5 days').replace(/\D/g,'') }} days
         </span>
       </div>
    </div>
    
    <!-- 4. Progress Bar (Highlighted Only) -->
    <div v-if="task.highlighted" class="w-full h-2 bg-black/10 rounded-full mb-8 overflow-hidden relative z-10">
      <div class="h-full bg-black rounded-full" style="width: 65%"></div>
    </div>
    
    <!-- 5. Footer Actions -->
    <div class="relative z-10 w-full flex items-end justify-between mt-auto">
      
      <!-- Highlighted Footer -->
      <div v-if="task.highlighted" class="flex items-center gap-3 w-full">
         <button class="flex-1 h-[52px] px-2 rounded-full border border-black/10 flex items-center justify-between hover:bg-black/5 transition group/btn bg-transparent">
          <div class="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
             <svg class="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
          </div>
          <span class="text-[13px] font-medium mx-auto opacity-70">select a project</span>
          <svg class="w-4 h-4 mr-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        <!-- Send Button -->
        <button class="w-[52px] h-[52px] rounded-full bg-black text-white flex items-center justify-center hover:scale-105 transition shrink-0 shadow-lg">
          <svg class="w-5 h-5 -ml-0.5 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>

      <!-- Standard Footer -->
      <template v-else>
          <!-- Project Tag -->
          <div v-if="task.location" class="h-10 px-1 pr-4 rounded-full bg-[#2a2a2a] flex items-center gap-3 max-w-[75%] border border-white/5">
             <div class="h-8 px-3 rounded-full flex items-center justify-center text-[10px] font-bold uppercase tracking-wider min-w-[60px]"
              :class="locationColors[task.locationColor] || 'bg-gray-600 text-white'"
             >
               {{ task.locationColor === 'red' ? 'P0-5903' : 'P0-5243' }}
             </div>
             <span class="text-xs text-gray-400 truncate font-medium">{{ task.location }}</span>
          </div>
          
          <!-- Call Button (White) -->
          <button class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg ml-auto hover:scale-105">
             <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
               <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-2.2 2.2a15.057 15.057 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1.01A11.36 11.36 0 018.59 3.99C8.59 3.44 8.14 3 7.59 3H4.03C3.48 3 3 3.44 3 3.99C3 13.28 10.73 21 20.01 21c.55 0 .99-.45 .99-.99v-3.56c0-.55-.44-.99-.99-.99z"/>
             </svg>
          </button>
      </template>
    </div>
  </div>
</template>
