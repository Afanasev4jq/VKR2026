<script setup>
import { computed, provide, ref } from "vue"
import SettingsPanel from "./components/SettingsPanel.vue"

const theme = ref("light")

const themeLabel = computed(() => {
  return theme.value === "dark" ? "Темная тема" : "Светлая тема"
})

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark"
}

// TODO:
// 1. Использовать provide
// 2. Передать theme
// 3. Передать toggleTheme
</script>

<template>
  <div class="container">
    <div class="card" :class="theme">
      <h1>Provide и Inject</h1>
      <p class="subtitle">
        Практика передачи состояния во вложенные компоненты без прокидывания props через каждый уровень.
      </p>

      <div class="status">
        <span class="pill">{{ themeLabel }}</span>
      </div>

      <SettingsPanel />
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
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  transition: background 0.2s ease, color 0.2s ease;
}

.card.light {
  background: white;
  color: #0f172a;
}

.card.dark {
  background: #0f172a;
  color: #f8fafc;
}

h1 {
  margin-bottom: 8px;
  text-align: center;
}

.subtitle {
  margin-bottom: 20px;
  text-align: center;
  color: inherit;
  opacity: 0.8;
}

.status {
  display: flex;
  justify-content: center;
  margin-bottom: 18px;
}

.pill {
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.14);
  color: inherit;
  font-weight: 700;
}
</style>
