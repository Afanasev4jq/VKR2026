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
      <h1>Условный рендеринг (Решение)</h1>
      <p class="subtitle">
        Практика переключения состояний интерфейса с помощью директив Vue.
      </p>

      <div class="controls">
        <button type="button" @click="setState('loading')">Загрузка</button>
        <button type="button" @click="setState('empty')">Пусто</button>
        <button type="button" @click="setState('data')">Данные</button>
      </div>

      <div class="panel">
        <div v-if="currentState === 'loading'" class="state-block loading-state">
          <div class="spinner"></div>
          <h2>Загрузка уведомлений...</h2>
          <p>Подождите, пока Vue отрисует состояние загрузки.</p>
        </div>

        <div v-else-if="currentState === 'empty'" class="state-block empty-state">
          <h2>Нет уведомлений</h2>
          <p>Сейчас здесь нечего показывать.</p>
        </div>

        <div v-else class="state-block data-state">
          <h2>Уведомления</h2>

          <ul class="notifications-list">
            <li v-for="item in notifications" :key="item.id" class="notification-item">
              {{ item.title }}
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

.state-block {
  min-height: 190px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.state-block h2 {
  margin-bottom: 10px;
}

.state-block p {
  color: #6b7280;
}

.spinner {
  width: 44px;
  height: 44px;
  border: 4px solid #cbd5e1;
  border-top-color: #2563eb;
  border-radius: 50%;
  margin-bottom: 16px;
  animation: spin 0.8s linear infinite;
}

.notifications-list {
  width: 100%;
  max-width: 520px;
  margin-top: 12px;
  list-style: none;
  display: grid;
  gap: 12px;
}

.notification-item {
  padding: 14px 16px;
  border-radius: 12px;
  background: white;
  border: 1px solid #dbeafe;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.08);
  text-align: left;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
