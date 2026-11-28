<script setup>
import { ref } from 'vue'

const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Generating June 2023 grid
// 1st was Thursday -> offset 4 empty slots
// Days 1-30
const calendarGrid = [
    { type: 'empty' }, { type: 'empty' }, { type: 'empty' }, { type: 'empty' },
    { type: 'day', date: 1, active: true }, { type: 'day', date: 2, active: true }, { type: 'day', date: 3, active: true },
    { type: 'day', date: 4 }, { type: 'day', date: 5 }, { type: 'day', date: 6 }, { type: 'day', date: 7 },
    { type: 'day', date: 8 }, { type: 'day', date: 9 }, { type: 'day', date: 10 }, { type: 'day', date: 11 },
    { type: 'day', date: 12, active: true }, { type: 'day', date: 13, active: true }, { type: 'day', date: 14, active: true }, { type: 'day', date: 15 },
    { type: 'day', date: 16 }, { type: 'day', date: 17, active: true }, { type: 'day', date: 18, active: true }, { type: 'day', date: 19, active: true },
    { type: 'day', date: 20, active: true }, { type: 'day', date: 21 }, { type: 'day', date: 22 }, { type: 'day', date: 23, active: true, highlighted: true },
    { type: 'day', date: 24 }, { type: 'day', date: 25 }, { type: 'day', date: 26 }, { type: 'day', date: 27 },
    { type: 'day', date: 28 }, { type: 'day', date: 29 }, { type: 'day', date: 30 }
]

</script>

<template>
    <div class="bg-black text-white p-8 pl-12">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
            <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-white/10">
                    <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <h2 class="text-3xl font-light">June 2023</h2>
            </div>
            <div class="flex gap-2">
                <button class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
                <button class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
            </div>
        </div>

        <!-- Days Header -->
        <div class="grid grid-cols-7 mb-8 text-center pt-8 border-t border-white/5">
            <div v-for="(day, index) in daysOfWeek" :key="index" class="text-gray-500 font-medium text-lg" :class="{'text-red-500': index === 0 || index === 6}">
                {{ day }}
            </div>
        </div>

        <!-- Calendar Grid -->
        <div class="grid grid-cols-7 gap-y-8 justify-items-center">
            <div v-for="(cell, index) in calendarGrid" :key="index" class="w-full flex justify-center relative group">
                <template v-if="cell.type === 'day'">
                    <!-- Highlighted Day (23) -->
                    <div v-if="cell.highlighted" class="relative z-10">
                        <div class="w-16 h-16 rounded-full bg-transparent border-4 border-red-600 flex items-center justify-center text-xl font-medium relative">
                           <div class="absolute inset-0 bg-red-600 opacity-20 rounded-full blur-sm"></div> 
                           <span class="relative text-white z-20">{{ cell.date }}</span>
                        </div>
                    </div>

                    <!-- Active Day (Red) -->
                    <div v-else-if="cell.active" class="relative group cursor-pointer">
                        <div class="w-16 h-16 rounded-full bg-[#ff3b30] flex items-center justify-center text-xl font-medium shadow-[0_10px_20px_rgba(255,59,48,0.3)] transition-transform group-hover:scale-110">
                            {{ cell.date }}
                        </div>

                        <!-- Tooltip Popup for 15th -->
                        <div v-if="cell.date === 15" class="absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 z-50 animate-fade-in-up">
                            <div class="text-[10px] text-gray-400 mb-1">Planned deadline</div>
                            <div class="text-sm font-medium">Design</div>
                        </div>
                    </div>

                    <!-- Inactive Day (Dashed) -->
                    <div v-else class="w-16 h-16 rounded-full border border-dashed border-gray-600 flex items-center justify-center text-xl font-medium text-gray-400">
                        {{ cell.date }}
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>
