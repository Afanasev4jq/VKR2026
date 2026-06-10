<script setup>
import { ref } from "vue"
import LiveClock from "./components/LiveClock.vue"

const showClock = ref(true)

function toggleClock() {
  showClock.value = !showClock.value
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Хуки жизненного цикла (Решение)</h1>
      <p class="subtitle">
        Практика монтирования компонента, запуска таймера и его очистки.
      </p>

      <div class="actions">
        <button type="button" @click="toggleClock">
          {{ showClock ? "Скрыть часы" : "Показать часы" }}
        </button>
      </div>

      <LiveClock v-if="showClock" />

      <div v-else class="placeholder">
        Компонент часов размонтирован.
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

h1 {
  margin-bottom: 8px;
  text-align: center;
}

.subtitle {
  margin-bottom: 24px;
  text-align: center;
  color: #6b7280;
}

.actions {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.placeholder {
  min-height: 180px;
  display: grid;
  place-items: center;
  text-align: center;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px dashed #cbd5e1;
  color: #6b7280;
}
</style>
