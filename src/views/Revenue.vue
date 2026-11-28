<script setup>
import { ref, computed, defineComponent } from 'vue'
import { ArrowUpRight, MoreHorizontal, Edit2, Move, ChevronDown } from 'lucide-vue-next'
import VChart, { THEME_KEY } from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import * as echarts from 'echarts/core' // Import whole echarts to access graphic

use([CanvasRenderer, LineChart, BarChart, GridComponent, TooltipComponent])

const period = ref('Month')

const REVENUE_DATA = [
  { name: 'Feb', value: 4000, cost: 2400 },
  { name: 'Mar', value: 3000, cost: 1398 },
  { name: 'Apr', value: 2000, cost: 9800 },
  { name: 'May', value: 2780, cost: 3908 },
  { name: 'Jun', value: 1890, cost: 4800 },
  { name: 'Jul', value: 2390, cost: 3800 },
  { name: 'Aug', value: 3490, cost: 4300 },
]

const DATA_SETS = {
   Week: [
      { name: 'Mon', value: 1200, cost: 800 },
      { name: 'Tue', value: 2100, cost: 1200 },
      { name: 'Wed', value: 800, cost: 400 },
      { name: 'Thu', value: 1600, cost: 1400 },
      { name: 'Fri', value: 2300, cost: 1800 },
      { name: 'Sat', value: 900, cost: 800 },
      { name: 'Sun', value: 500, cost: 200 },
   ],
   Month: REVENUE_DATA,
   Year: [
      { name: '2019', value: 45000, cost: 30000 },
      { name: '2020', value: 52000, cost: 35000 },
      { name: '2021', value: 48000, cost: 40000 },
      { name: '2022', value: 61000, cost: 45000 },
      { name: '2023', value: 85000, cost: 50000 },
   ]
}

const BUDGET_DATA = [
  { name: 'Labor', used: 48, remaining: 52 },
  { name: 'Materials', used: 22, remaining: 78 },
  { name: 'Equipment', used: 67, remaining: 33 },
]

const activeData = computed(() => DATA_SETS[period.value])

const currentRevenue = computed(() => {
    return period.value === 'Week' ? '12,450' : period.value === 'Month' ? '87,335' : '945,200'
})

const cashFlowValue = computed(() => {
    return period.value === 'Week' ? '12,355' : '40,355'
})

// ECharts Options
const revenueChartOption = computed(() => ({
    grid: { top: 10, right: 0, bottom: 0, left: -10 },
    tooltip: { 
        trigger: 'axis',
        backgroundColor: '#000',
        textStyle: { color: '#fff' },
        borderWidth: 0,
        formatter: (params) => `$${params[0].value}`
    },
    xAxis: { show: false, type: 'category', data: activeData.value.map(d => d.name) },
    yAxis: { show: false, type: 'value' },
    series: [{
        data: activeData.value.map(d => d.value),
        type: 'line',
        smooth: true,
        showSymbol: false,
        lineStyle: { width: 2, color: '#000' },
        areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(0,0,0,0.1)' },
                { offset: 1, color: 'rgba(0,0,0,0)' }
            ])
        }
    }]
}))

const cashFlowChartOption = computed(() => ({
    grid: { top: 10, right: 0, bottom: 0, left: -10 },
    tooltip: {
        trigger: 'axis',
        formatter: (params) => {
             const v = params[0].value;
             return `<div style="background:#3b82f6;color:white;padding:2px 8px;border-radius:99px;font-size:12px">$${v}</div>`
        },
        backgroundColor: 'transparent',
        borderWidth: 0,
        padding: 0
    },
    xAxis: { show: false, type: 'category', data: activeData.value.map(d => d.name) },
    yAxis: { show: false, type: 'value' },
    series: [
        {
            name: 'Value',
            data: activeData.value.map(d => d.value),
            type: 'line',
            smooth: true,
            showSymbol: false,
            lineStyle: { width: 2, color: '#fff' }
        },
        {
            name: 'Cost',
            data: activeData.value.map(d => d.cost),
            type: 'line',
            smooth: true,
            showSymbol: false,
            lineStyle: { width: 1, color: '#666', type: 'dashed' }
        }
    ]
}))
</script>

<template>
    <div class="h-full overflow-y-auto pb-4 custom-scrollbar">
      <div class="flex justify-between items-center mb-8">
         <h1 class="text-4xl font-light text-white">Revenue Management</h1>
         
         <div class="flex bg-[#1a1a1a] p-1 rounded-full border border-white/5">
            <button 
                v-for="p in ['Week', 'Month', 'Year']" 
                :key="p"
                @click="period = p"
                class="px-4 py-2 rounded-full text-sm font-medium transition-all"
                :class="period === p ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'"
            >
                {{ p }}
            </button>
         </div>
      </div>

      <div class="grid grid-cols-12 gap-6 h-[650px]">
         
         <!-- Left Column: Deal History -->
         <div class="col-span-3 bg-[#3b6eff] rounded-[2.5rem] p-6 relative flex flex-col">
            <div class="text-blue-100 mb-6">Deal history</div>
            
            <div class="mb-8 hover:bg-blue-600/30 p-2 rounded-2xl transition-colors cursor-pointer">
               <div class="flex items-center justify-between bg-blue-600/30 p-4 rounded-3xl border border-blue-400/30 mb-2">
                  <span class="text-2xl font-light">$434,350.00</span>
                  <div class="w-8 h-8 rounded-full border border-blue-200/30 flex items-center justify-center">
                     <ArrowUpRight :size="14" />
                  </div>
               </div>
               <div class="text-sm font-medium">High-Rise Residential Complex</div>
               <div class="flex justify-between text-xs text-blue-200 mt-1">
                  <span>Urban Developments Inc</span>
                  <span>July 2020</span>
               </div>
            </div>

            <div class="mb-8 hover:bg-blue-600/30 p-2 rounded-2xl transition-colors cursor-pointer">
                <div class="flex items-center justify-between bg-white text-[#3b6eff] p-4 rounded-3xl mb-2 shadow-lg">
                  <span class="text-2xl font-medium">$350,000.00</span>
                   <div class="w-8 h-8 rounded-full border border-blue-100 flex items-center justify-center">
                     <ArrowUpRight :size="14" />
                  </div>
               </div>
            </div>

            <div class="mt-auto hover:bg-blue-600/30 p-2 rounded-2xl transition-colors cursor-pointer">
               <div class="text-sm font-medium">Cultural Center Renovation</div>
               <div class="flex justify-between text-xs text-blue-200 mt-1 mb-2">
                  <span>City of Historic District</span>
                  <span>January 2018</span>
               </div>
               <div class="flex items-center justify-between bg-blue-600/30 p-4 rounded-3xl border border-blue-400/30">
                  <span class="text-2xl font-light">$400,000.00</span>
                  <div class="w-8 h-8 rounded-full border border-blue-200/30 flex items-center justify-center">
                     <ArrowUpRight :size="14" />
                  </div>
               </div>
            </div>
         </div>

         <!-- Center/Right Grid -->
         <div class="col-span-9 grid grid-cols-3 grid-rows-2 gap-6">
            
            <!-- Comparison of Revenue (2 cols wide) -->
            <div class="col-span-2 bg-[#e5e5e5] text-black rounded-[2.5rem] p-6">
               <div class="flex justify-between items-start mb-4">
                  <div>
                     <div class="text-sm text-gray-600 mb-1">Comparison of Revenue ({{ period }})</div>
                     <div class="text-4xl font-light animate-pulse-once">
                        {{ currentRevenue }}
                     </div>
                     <div class="text-xs text-gray-500">update 1 day ago</div>
                  </div>
                  <div class="flex gap-2">
                     <button class="p-2 rounded-full bg-black/5 hover:bg-black/10"><MoreHorizontal :size="16"/></button>
                  </div>
               </div>
               
               <div class="h-40 w-full relative">
                  <v-chart class="chart" :option="revenueChartOption" autoresize />
                  <!-- Badge Overlay -->
                  <div class="absolute top-1/2 left-1/3 bg-[#3b6eff] text-white text-[10px] px-2 py-1 rounded-full">+6%</div>
               </div>
            </div>

            <!-- Budget Management -->
            <div class="bg-[#3b6eff] rounded-[2.5rem] p-6 text-white flex flex-col">
               <div class="flex justify-between mb-4">
                  <span class="font-medium">Budget<br/>Management</span>
                  <div class="flex gap-1">
                     <div class="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10"><Edit2 :size="12"/></div>
                     <div class="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10"><Move :size="12"/></div>
                  </div>
               </div>

               <div class="bg-white text-[#3b6eff] px-3 py-2 rounded-full text-xs font-bold mb-4 flex justify-between items-center cursor-pointer hover:bg-blue-50 transition-colors">
                  <span>High-Rise...</span>
                  <ChevronDown :size="14" />
               </div>
               
               <div class="flex-1 flex items-end justify-between gap-2">
                  <div v-for="(item, i) in BUDGET_DATA" :key="i" class="flex flex-col items-center w-full group cursor-pointer">
                     <div class="w-full bg-blue-800/50 rounded-t-lg relative overflow-hidden h-32 flex flex-col justify-end">
                        <div class="w-full bg-white transition-all duration-1000 group-hover:bg-[#E7FF66]" :style="{ height: `${item.used}%` }"></div>
                        <div class="absolute top-1 left-0 w-full text-center text-[8px]">{{ item.used }}%</div>
                     </div>
                     <span class="text-[9px] mt-1">{{ item.name }}</span>
                  </div>
               </div>
            </div>

            <!-- Cost Control -->
            <div class="bg-[#1a1a1a] rounded-[2.5rem] p-6 border border-white/5 relative overflow-hidden group">
                <div class="flex justify-between items-start z-10 relative">
                   <div>
                      <div class="text-gray-400 text-xs mb-1">Cost Control</div>
                      <div class="text-xs text-gray-500">2023</div>
                      <div class="text-3xl font-light text-white mt-2">$53,775</div>
                      <div class="text-[10px] text-blue-400">-11.6%(-$6.7k) vs. prior</div>
                   </div>
                   <div class="flex gap-1">
                      <button class="p-1.5 rounded-full bg-white/5"><Edit2 :size="12" class="text-gray-400"/></button>
                   </div>
                </div>
                <div class="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-around px-4">
                    <div v-for="(h, i) in [30, 45, 20, 60, 80, 40, 50]" :key="i" class="w-8 rounded-t-lg transition-all duration-500" :class="i === 4 ? 'bg-[#3b6eff] h-16 relative group-hover:bg-[#fb923c]' : 'bg-white/5 h-10 group-hover:bg-white/10'" :style="{height: `${h}%`}">
                        <div v-if="i === 4" class="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#3b6eff] text-white text-[9px] px-1.5 py-0.5 rounded transition-colors group-hover:bg-[#fb923c]">6,360</div>
                    </div>
                </div>
            </div>

            <!-- Cash Flow -->
            <div class="col-span-2 bg-[#1a1a1a] rounded-[2.5rem] p-6 border border-white/5">
                <div class="flex justify-between items-start mb-4">
                   <div>
                      <div class="text-white font-medium">Cash flow trend & Forecasting</div>
                      <div class="text-xs text-gray-500">grew 5% this period</div>
                      <div class="text-4xl font-light text-white mt-2">
                        {{ cashFlowValue }}
                      </div>
                   </div>
                   <div class="flex gap-2">
                      <div class="text-[10px] text-gray-400 text-right">
                         <div>— money out</div>
                         <div>— money in</div>
                      </div>
                   </div>
                </div>
                
                <div class="h-32 w-full">
                   <v-chart class="chart" :option="cashFlowChartOption" autoresize />
                </div>
            </div>

         </div>
      </div>
    </div>
</template>

<style scoped>
.chart {
  height: 100%;
  width: 100%;
}
</style>
