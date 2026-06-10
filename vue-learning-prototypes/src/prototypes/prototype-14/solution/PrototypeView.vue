<script setup>
import { computed } from "vue"
import { useToggle } from "./composables/useToggle.js"

const { isOn, toggle, turnOn, turnOff } = useToggle()

const statusText = computed(() => {
  return isOn.value ? "Уведомления включены." : "Уведомления выключены."
})
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Composables (Решение)</h1>
      <p class="subtitle">
        Практика выноса переиспользуемой реактивной логики в собственный composable.
      </p>

      <div class="status-panel" :class="{ active: isOn }">
        <p class="label">Текущее состояние</p>
        <h2>{{ isOn ? "ВКЛ" : "ВЫКЛ" }}</h2>
        <p>{{ statusText }}</p>
      </div>

      <div class="actions">
        <button type="button" @click="turnOn">Включить</button>
        <button type="button" @click="turnOff">Выключить</button>
        <button type="button" @click="toggle">Переключить</button>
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

.status-panel {
  padding: 24px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  text-align: center;
}

.status-panel.active {
  background: #eff6ff;
  border-color: #bfdbfe;
}

.label {
  margin-bottom: 8px;
  color: #64748b;
  font-weight: 600;
}

h2 {
  margin-bottom: 10px;
  font-size: 36px;
}

.actions {
  margin-top: 18px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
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
