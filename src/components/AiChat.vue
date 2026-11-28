<script setup>
import { ref, watch, nextTick } from 'vue'
import { Calendar, Bell, Plus, Settings, X, Search, Mic, ArrowUpRight, Sparkles, Check, File, User, Moon, Volume2, LogOut, ChevronRight, Briefcase } from 'lucide-vue-next'
import { chatWithAssistant } from '../services/geminiService'
import userAvatar from '../assets/images/user-avatar.png'

// State
const inputValue = ref('')
const isProcessing = ref(false)
const lastResponse = ref(null)
const isExpanded = ref(false)
const activePopup = ref(null) // 'calendar', 'notifications', 'settings', 'add'
const activeModal = ref(null) // 'task', 'project', 'invite'
const uploadedFile = ref(null)
const fileInput = ref(null)

// For Calendar
const currentDate = ref(new Date())
const monthName = currentDate.value.toLocaleString('default', { month: 'long' })
const year = currentDate.value.getFullYear()
const daysInMonth = new Date(year, currentDate.value.getMonth() + 1, 0).getDate()
const startDayOffset = new Date(year, currentDate.value.getMonth(), 1).getDay()
const today = new Date()
const isCurrentMonth = today.getMonth() === currentDate.value.getMonth() && today.getFullYear() === currentDate.value.getFullYear()

// Quick Actions
const quickActions = [
  "most urgent task today",
  "blocking progress",
  "top project risks",
  "unassigned tasks"
]

// Handlers
const togglePopup = (popup) => {
    if (activePopup.value === popup) {
        activePopup.value = null
    } else {
        activePopup.value = popup
        if (isExpanded.value) isExpanded.value = false
    }
}

const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    uploadedFile.value = {
        name: file.name,
        url: url,
        type: file.type.startsWith('image/') ? 'image' : 'file'
    }

    if (!inputValue.value) {
        inputValue.value = "Review this file and "
    }
}

const handleSubmit = async () => {
    if (!inputValue.value.trim() && !uploadedFile.value) return

    isExpanded.value = true // Ensure expanded to show response
    isProcessing.value = true
    lastResponse.value = null
    activePopup.value = null

    // Mock tasks for context - in real app pass props
    const mockTasks = [
        { title: 'High-Rise Construction', status: 'IN_PROGRESS', priority: 'high', assignee: { name: 'Jade Wang' }, dueDate: '2023.12.08' }
    ]

    const prompt = uploadedFile.value ? `[Attached File: ${uploadedFile.value.name}] ${inputValue.value}` : inputValue.value
    
    // Call Service
    const response = await chatWithAssistant(prompt, mockTasks)
    
    lastResponse.value = response
    isProcessing.value = false
    inputValue.value = ''
    uploadedFile.value = null
}

const openModal = (type) => {
    activePopup.value = null
    isExpanded.value = false
    activeModal.value = type
}

const closeModal = () => {
    activeModal.value = null
}

const closeAll = () => {
    activePopup.value = null
    isExpanded.value = false
    lastResponse.value = null
    inputValue.value = ''
    uploadedFile.value = null
}

const handleChipClick = (text) => {
    inputValue.value = text + " "
}

</script>

<template>
<div class="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
    <div class="pointer-events-auto relative">
        
        <!-- === POPUPS === -->
        
        <!-- Notifications Popup -->
        <transition name="slide-up">
            <div v-if="activePopup === 'notifications'" class="absolute bottom-20 left-0 w-80 bg-[#1a1a1a]/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-4 z-50 text-white">
               <div class="flex justify-between items-center mb-4 px-2">
                  <h3 class="font-semibold">Notifications</h3>
                  <span class="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">3 new</span>
               </div>
               <div class="space-y-2">
                  <div class="p-3 bg-white/5 rounded-2xl flex gap-3 hover:bg-white/10 cursor-pointer transition-colors">
                     <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 animate-pulse"><Bell :size="14" /></div>
                     <div>
                        <p class="text-sm text-gray-200 leading-tight">Team meeting in 15 mins</p>
                        <p class="text-xs text-gray-500 mt-1">10:00 AM • Zoom</p>
                     </div>
                  </div>
               </div>
            </div>
        </transition>

        <!-- Calendar Popup -->
         <transition name="slide-up">
            <div v-if="activePopup === 'calendar'" class="absolute bottom-20 left-0 w-64 bg-white text-black rounded-3xl shadow-2xl p-4 z-50">
               <div class="flex justify-between items-center mb-4">
                  <span class="font-bold text-sm">{{ monthName }} {{ year }}</span>
                  <div class="flex gap-1">
                     <button class="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs hover:bg-gray-200">&lt;</button>
                     <button class="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs hover:bg-gray-200">&gt;</button>
                  </div>
               </div>
               <div class="grid grid-cols-7 text-center text-xs mb-2 text-gray-400">
                  <div v-for="d in ['S', 'M', 'T', 'W', 'T', 'F', 'S']" :key="d">{{ d }}</div>
               </div>
               <div class="grid grid-cols-7 text-center text-sm gap-y-2">
                  <div v-for="i in startDayOffset" :key="`empty-${i}`"></div>
                  <div v-for="d in daysInMonth" :key="d" class="w-6 h-6 mx-auto flex items-center justify-center rounded-full" :class="isCurrentMonth && d === today.getDate() ? 'bg-black text-white' : 'hover:bg-gray-100'">
                     {{ d }}
                  </div>
               </div>
            </div>
         </transition>

        <!-- Quick Add Popup -->
         <transition name="slide-up">
             <div v-if="activePopup === 'add'" class="absolute bottom-20 left-0 w-48 bg-[#1a1a1a]/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-2 z-50">
                <button @click="openModal('task')" class="w-full flex items-center gap-3 p-3 hover:bg-white/10 rounded-2xl text-left text-sm text-white transition-colors">
                   <div class="bg-blue-500 p-1.5 rounded-lg"><Check :size="14" class="text-white" /></div>
                   New Task
                </button>
                <button @click="openModal('project')" class="w-full flex items-center gap-3 p-3 hover:bg-white/10 rounded-2xl text-left text-sm text-white transition-colors">
                   <div class="bg-orange-500 p-1.5 rounded-lg"><File :size="14" class="text-white" /></div>
                   New Project
                </button>
                <button @click="openModal('invite')" class="w-full flex items-center gap-3 p-3 hover:bg-white/10 rounded-2xl text-left text-sm text-white transition-colors">
                   <div class="bg-green-400 p-1.5 rounded-lg text-black"><User :size="14" /></div>
                   Invite Member
                </button>
             </div>
         </transition>

        <!-- Settings Popup -->
        <transition name="slide-up">
             <div v-if="activePopup === 'settings'" class="absolute bottom-20 right-0 w-64 bg-[#1a1a1a]/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-4 z-50 text-white">
               <h3 class="font-semibold mb-3 px-2">Settings</h3>
               <div class="space-y-1">
                  <div class="flex items-center justify-between p-3 hover:bg-white/5 rounded-2xl cursor-pointer">
                     <div class="flex items-center gap-3 text-sm text-gray-300">
                        <Moon :size="16" />
                        <span>Dark Mode</span>
                     </div>
                     <div class="w-8 h-4 bg-blue-500 rounded-full relative"><div class="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div></div>
                  </div>
                   <div class="flex items-center justify-between p-3 hover:bg-red-500/20 rounded-2xl cursor-pointer text-red-400">
                     <div class="flex items-center gap-3 text-sm">
                        <LogOut :size="16" />
                        <span>Log Out</span>
                     </div>
                     <ChevronRight :size="16" />
                  </div>
               </div>
            </div>
        </transition>


        <!-- === MAIN INTERFACE === -->
        
        <!-- EXPANDED CHAT VIEW -->
        <transition name="zoom">
            <div v-if="isExpanded" class="w-[700px] bg-blue-600/30 backdrop-blur-[40px] border border-white/20 rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden mb-4">
               <!-- Close Button -->
               <button @click="closeAll" class="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-20">
                  <X :size="16" />
               </button>

               <!-- Response Area -->
                <div v-if="lastResponse" class="mb-6 h-[200px] overflow-y-auto custom-scrollbar p-4 bg-white/5 rounded-3xl border border-white/10 relative z-10 text-white">
                     <div class="flex gap-4">
                        <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg shadow-blue-500/30">
                           <Sparkles :size="16" class="text-white" />
                        </div>
                        <div class="text-gray-100 font-light leading-relaxed whitespace-pre-wrap text-sm">
                           {{ lastResponse }}
                        </div>
                     </div>
                </div>

                <!-- Suggestions / Chips -->
                <div v-else class="flex flex-wrap gap-3 mb-6 pr-10 relative z-10">
                    <button v-for="action in quickActions" :key="action" @click="handleChipClick(action)" class="bg-white/10 hover:bg-white/20 border border-white/5 rounded-full px-4 py-2 text-sm text-white flex items-center gap-2 transition-colors group">
                        {{ action }} <Plus :size="14" class="opacity-70 group-hover:rotate-90 transition-transform" />
                    </button>
                </div>

                <!-- Input Area (Expanded) -->
                <div class="flex items-center gap-4 mt-4 pl-1 relative z-10">
                    <input type="file" ref="fileInput" class="hidden" @change="handleFileUpload" accept="image/*,.pdf,.dwg">
                    <button @click="fileInput.click()" class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                        <Plus :size="20" />
                    </button>

                    <input type="text" v-model="inputValue" @keydown.enter="handleSubmit" class="flex-1 bg-transparent border-none outline-none text-white text-xl font-light placeholder-white/40" placeholder="Ask anything...">

                    <button @click="handleSubmit" class="w-14 h-14 rounded-full bg-white text-blue-900 flex items-center justify-center hover:scale-105 transition-all shadow-lg">
                        <div v-if="isProcessing" class="w-5 h-5 border-2 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                        <ArrowUpRight v-else :size="28" :stroke-width="2" />
                    </button>
                </div>
            </div>
        </transition>


        <!-- COLLAPSED CONTROL BAR (Default) -->
        <transition name="fade">
            <div v-if="!isExpanded" class="flex items-center">
                
                <div @click="isExpanded = true" class="bg-gray-500/30 backdrop-blur-xl rounded-full h-20 pl-3 pr-3 flex items-center gap-4 border border-white/10 shadow-2xl w-auto max-w-[800px] cursor-text group hover:bg-gray-500/40 transition-all">
                    
                    <!-- Left Actions (White Circles) -->
                    <div class="flex items-center gap-3">
                        <button @click.stop="togglePopup('calendar')" class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg">
                            <Calendar :size="20" stroke-width="2" />
                        </button>
                        <button @click.stop="togglePopup('notifications')" class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg relative">
                            <Bell :size="20" stroke-width="2" />
                            <div class="absolute top-0 right-0 w-4 h-4 bg-red-500 text-[10px] text-white flex items-center justify-center rounded-full border-2 border-white">3</div>
                        </button>
                        <button @click.stop="togglePopup('add')" class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg">
                            <Plus :size="24" stroke-width="2" />
                        </button>
                    </div>

                    <!-- Center Blue Input Pill -->
                    <div class="h-14 bg-[#3b6eff] rounded-full flex items-center px-2 flex-1 min-w-[360px] shadow-lg relative overflow-hidden group-hover:bg-[#3260eb] transition-colors">
                        <!-- Left Sparkle -->
                        <div class="w-10 h-10 flex items-center justify-center text-white">
                            <Sparkles :size="20" fill="white" />
                        </div>
                        
                        <!-- Text -->
                        <span class="text-white/90 text-sm font-medium ml-1 flex-1 text-center truncate">Ask me anything...</span>

                        <!-- Right Actions inside Blue Pill -->
                        <div class="flex items-center gap-2">
                             <button class="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white">
                                <Mic :size="20" />
                             </button>
                             <div class="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white">
                                <!-- Waveform simulation -->
                                <div class="flex gap-0.5 items-center h-4">
                                    <div class="w-0.5 h-2 bg-white rounded-full animate-pulse"></div>
                                    <div class="w-0.5 h-4 bg-white rounded-full animate-pulse delay-75"></div>
                                    <div class="w-0.5 h-3 bg-white rounded-full animate-pulse delay-150"></div>
                                    <div class="w-0.5 h-2 bg-white rounded-full animate-pulse delay-100"></div>
                                </div>
                             </div>
                        </div>
                    </div>

                    <!-- Right Actions (White Circles) -->
                    <div class="flex items-center gap-3">
                        <button @click.stop="togglePopup('settings')" class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg">
                            <Settings :size="22" stroke-width="2" />
                        </button>
                        <!-- Close / X Button (as per reference Figure 3) -->
                        <button @click.stop="isExpanded = false" class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg">
                            <X :size="22" stroke-width="2" />
                        </button>
                    </div>

                </div>

            </div>
        </transition>

        <!-- === MODALS === -->
        <transition name="fade">
            <div v-if="activeModal" class="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm" @click="closeModal">
                <div class="bg-[#1a1a1a] p-8 rounded-3xl w-full max-w-sm border border-white/10 shadow-2xl text-white" @click.stop>
                     <div class="flex justify-between items-center mb-6">
                        <h2 class="text-xl font-light">
                            {{ activeModal === 'task' ? 'New Task' : activeModal === 'project' ? 'New Project' : 'Invite Member' }}
                        </h2>
                        <button @click="closeModal" class="p-2 hover:bg-white/10 rounded-full"><X :size="20" /></button>
                     </div>
                     <!-- Simple Mock Content -->
                     <div class="space-y-4">
                        <div>
                            <label class="block text-xs text-gray-400 mb-1">Title</label>
                            <input type="text" class="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500" placeholder="Enter details...">
                        </div>
                        <button @click="closeModal" class="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors">Confirm</button>
                     </div>
                </div>
            </div>
        </transition>

    </div>
</div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}

/* Animations */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
}
.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.95);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.zoom-enter-active,
.zoom-leave-active {
  transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.zoom-enter-from,
.zoom-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
}
</style>
