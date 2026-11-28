<script setup>
import { ref, computed } from 'vue'
import VChart, { THEME_KEY } from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart } from 'echarts/charts' // Import BarChart too
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'

use([CanvasRenderer, PieChart, BarChart, GridComponent, TooltipComponent, LegendComponent])

const statusCounts = [
    { name: 'To Do', value: 8, color: '#ef4444' },
    { name: 'In Progress', value: 5, color: '#E7FF66' },
    { name: 'Review', value: 3, color: '#3b82f6' },
    { name: 'Completed', value: 12, color: '#f97316' },
]

const workloadData = [
    { name: 'Mon', tasks: 4 },
    { name: 'Tue', tasks: 3 },
    { name: 'Wed', tasks: 7 },
    { name: 'Thu', tasks: 5 },
    { name: 'Fri', tasks: 8 },
    { name: 'Sat', tasks: 2 },
    { name: 'Sun', tasks: 1 },
]

// ECharts Options
const pieChartOption = computed(() => ({
    tooltip: {
        trigger: 'item',
        backgroundColor: '#1c1c1e',
        textStyle: { color: '#fff' },
        borderWidth: 0,
        formatter: '{b}: {c} ({d}%)'
    },
    series: [
        {
            name: 'Task Status',
            type: 'pie',
            radius: ['60%', '90%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#1a1a1a',
                borderWidth: 2
            },
            label: { show: false },
            data: statusCounts.map(item => ({
                value: item.value,
                name: item.name,
                itemStyle: { color: item.color }
            }))
        }
    ]
}))

const barChartOption = computed(() => ({
    tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#1c1c1e',
        textStyle: { color: '#fff' },
        borderWidth: 0
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: [
        {
            type: 'category',
            data: workloadData.map(d => d.name),
            axisTick: { alignWithLabel: true },
            axisLine: { show: false },
            axisLabel: { color: '#888' }
        }
    ],
    yAxis: [
        {
            type: 'value',
            splitLine: { lineStyle: { color: '#333' } },
            axisLabel: { color: '#888' }
        }
    ],
    series: [
        {
            name: 'Tasks',
            type: 'bar',
            barWidth: '60%',
            data: workloadData.map((d, i) => ({
                value: d.tasks,
                itemStyle: {
                    color: i % 2 === 0 ? '#3b82f6' : '#2563eb',
                    borderRadius: [4, 4, 0, 0]
                }
            }))
        }
    ]
}))
</script>

<template>
    <div class="h-full overflow-y-auto pb-32 custom-scrollbar">
      <h2 class="text-3xl font-bold mb-8 text-white">Project Reports</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Status Distribution -->
        <div class="bg-[#1a1a1a] p-6 rounded-[2.5rem] border border-white/5">
          <h3 class="text-xl font-semibold mb-6 text-white">Task Status Distribution</h3>
          <div class="h-[300px] w-full">
            <v-chart class="chart" :option="pieChartOption" autoresize />
          </div>
          <div class="flex justify-center gap-4 mt-4 flex-wrap">
              <div v-for="item in statusCounts" :key="item.name" class="flex items-center gap-2">
                  <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: item.color }"></div>
                  <span class="text-sm text-gray-400">{{ item.name }}</span>
              </div>
          </div>
        </div>

        <!-- Weekly Activity -->
        <div class="bg-[#1a1a1a] p-6 rounded-[2.5rem] border border-white/5">
          <h3 class="text-xl font-semibold mb-6 text-white">Weekly Activity</h3>
          <div class="h-[300px] w-full">
            <v-chart class="chart" :option="barChartOption" autoresize />
          </div>
        </div>
      </div>

       <div class="mt-8 bg-[#E7FF66] text-black p-8 rounded-[2.5rem] relative overflow-hidden">
            <div class="relative z-10 max-w-2xl">
                <h3 class="text-4xl font-bold mb-4">You're ahead of schedule!</h3>
                <p class="text-lg font-medium opacity-80 mb-6">Based on your current velocity, the Shanghai Center Renovation project will be completed 3 days early.</p>
                <button class="px-6 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-900 transition-colors">
                    View Schedule Details
                </button>
            </div>
            <div class="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/20 to-transparent"></div>
            <!-- Decorative circles -->
            <div class="absolute -right-20 -top-20 w-96 h-96 rounded-full border-[40px] border-black/5"></div>
       </div>
    </div>
</template>

<style scoped>
.chart {
  height: 100%;
  width: 100%;
}
</style>
