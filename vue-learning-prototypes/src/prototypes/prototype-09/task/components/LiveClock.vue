<script setup>
import { onMounted, onUnmounted, ref } from "vue"

const time = ref(new Date().toLocaleTimeString())
const ticks = ref(0)
let timerId = null

function updateTime() {
  time.value = new Date().toLocaleTimeString()
  ticks.value += 1
}

// TODO:
// 1. В onMounted запустить setInterval(updateTime, 1000)
// 2. Сохранить id таймера в timerId
// 3. В onUnmounted очистить таймер через clearInterval(timerId)
</script>

<template>
  <div class="clock-card">
    <p class="label">Текущее время</p>
    <h2>{{ time }}</h2>
    <p class="meta">Тиков таймера: {{ ticks }}</p>
  </div>
</template>

<style scoped>
.clock-card {
  min-height: 180px;
  display: grid;
  place-items: center;
  text-align: center;
  border-radius: 16px;
  background: linear-gradient(135deg, #eff6ff, #ffffff);
  border: 1px solid #dbeafe;
  padding: 24px;
}

.label {
  color: #6b7280;
}

h2 {
  font-size: 42px;
  margin: 8px 0;
}

.meta {
  color: #2563eb;
  font-weight: 600;
}
</style>
