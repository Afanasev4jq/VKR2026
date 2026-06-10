<script setup>
import { ref } from "vue"

const currentState = ref("loading")

const notifications = ref([
  { id: 1, title: "К курсу присоединился новый студент" },
  { id: 2, title: "Срок сдачи домашней работы был обновлен" },
  { id: 3, title: "Прототип 05 готов к проверке" }
])

function setState(state) {
  currentState.value = state
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Условный рендеринг</h1>
      <p class="subtitle">
        Практика переключения состояний интерфейса с помощью директив Vue.
      </p>

      <div class="controls">
        <button type="button" @click="setState('loading')">Загрузка</button>
        <button type="button" @click="setState('empty')">Пусто</button>
        <button type="button" @click="setState('data')">Данные</button>
      </div>

      <div class="panel">
        <div v-if="currentState === 'loading'" class="placeholder">
          Загрузка уведомлений...
        </div>

        <div v-else-if="currentState === 'empty'" class="placeholder">
          Пока уведомлений нет.
        </div>

        <div v-else>
          <ul>
            <li v-for="notification in notifications" :key="notification.id">
              {{ notification.title }}
            </li>
          </ul>
        </div>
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
  margin-bottom: 20px;
  text-align: center;
  color: #6b7280;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #1d4ed8;
}

.panel {
  min-height: 240px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 24px;
  background: #f9fafb;
}

.placeholder {
  height: 100%;
  min-height: 190px;
  display: grid;
  place-items: center;
  text-align: center;
  color: #6b7280;
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  padding: 24px;
}
</style>
