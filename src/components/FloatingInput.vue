<script setup>
import { ref } from 'vue'

const inputText = ref('')
const isListening = ref(false)

const handleSend = () => {
  console.log('Send message:', inputText.value)
  inputText.value = ''
}

const toggleVoice = () => {
  isListening.value = !isListening.value
}
</script>

<template>
  <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-3xl px-4">
    <div class="flex items-center gap-3 px-6 py-4 rounded-full bg-blue-600/90 glass-effect shadow-2xl">
      <!-- 日历图标 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition">
        <span class="text-xl">📅</span>
      </button>
      
      <!-- 通知图标 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition relative">
        <span class="text-xl">🔔</span>
        <span class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
          3
        </span>
      </button>
      
      <!-- 添加按钮 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition">
        <span class="text-2xl">+</span>
      </button>
      
      <!-- AI 助手图标 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-400 transition">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
        </svg>
      </button>
      
      <!-- 输入框 -->
      <div class="flex-1">
        <input 
          v-model="inputText"
          type="text" 
          placeholder="Ask me anything..."
          class="w-full bg-transparent border-none outline-none text-white placeholder-white/60 text-base"
          @keyup.enter="handleSend"
        >
      </div>
      
      <!-- 语音图标 -->
      <button 
        @click="toggleVoice"
        class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition"
        :class="isListening ? 'bg-red-500' : 'bg-transparent'"
      >
        <span class="text-xl">🎤</span>
      </button>
      
      <!-- 波形图标 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v18m4-16v14m4-10v6m-12-8v10m-4-6v2"/>
        </svg>
      </button>
      
      <!-- 设置图标 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition">
        <span class="text-xl">⚙️</span>
      </button>
      
      <!-- 关闭按钮 -->
      <button class="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition">
        <span class="text-xl">✕</span>
      </button>
    </div>
  </div>
</template>
