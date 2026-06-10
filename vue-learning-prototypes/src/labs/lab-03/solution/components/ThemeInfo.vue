<script setup>
import { inject } from "vue"

const theme = inject("theme", "light")
const toggleTheme = inject("toggleTheme", () => {})
const workspaceTitle = inject("workspaceTitle", "Рабочее пространство")
</script>

<template>
  <div class="info-card" :class="theme">
    <span class="label">Вложенные настройки</span>
    <strong>{{ workspaceTitle }}</strong>
    <p>Тема интерфейса: {{ theme === "dark" ? "темная" : "светлая" }}</p>
    <button type="button" @click="toggleTheme">Переключить тему</button>
  </div>
</template>

<style scoped>
.info-card {
  display: grid;
  gap: 10px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
}

.info-card.light {
  background: #f8fafc;
  color: #0f172a;
}

.info-card.dark {
  background: #0f172a;
  border-color: #334155;
  color: white;
}

.label {
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

p {
  margin: 0;
}

button {
  width: fit-content;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  padding: 10px 14px;
  background: #e2e8f0;
  color: #0f172a;
  font-weight: 700;
}
</style>
