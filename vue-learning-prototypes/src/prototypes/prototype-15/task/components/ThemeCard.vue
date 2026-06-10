<script setup>
import { inject } from "vue"

const theme = inject("theme", "light")
const toggleTheme = inject("toggleTheme", () => {})

// TODO:
// 1. Получить theme через inject
// 2. Получить toggleTheme через inject
</script>

<template>
  <div class="theme-card">
    <h3>Вложенная карточка темы</h3>
    <p>Текущая тема из inject: {{ theme }}</p>
    <button type="button" @click="toggleTheme">Переключить тему</button>
  </div>
</template>

<style scoped>
.theme-card {
  padding: 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.8);
  color: #0f172a;
}

h3 {
  margin-bottom: 10px;
}

p {
  margin-bottom: 14px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
