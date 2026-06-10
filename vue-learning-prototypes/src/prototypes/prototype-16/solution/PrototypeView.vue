<script setup>
import { ref } from "vue"
import ActionPanel from "./components/ActionPanel.vue"

const likes = ref(0)
const status = ref("Пока без действий")
const history = ref([])

function handleLike() {
  likes.value += 1
  status.value = "Понравилось пользователю"
  history.value.unshift(`Поставлен лайк #${likes.value}`)
}

function handleArchive() {
  status.value = "Отправлено в архив"
  history.value.unshift("Материал отправлен в архив")
}

function handleReset() {
  likes.value = 0
  status.value = "Пока без действий"
  history.value = []
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>События через emits (Решение)</h1>
      <p class="subtitle">
        Дочерний компонент отправляет события, а родитель меняет состояние.
      </p>

      <ActionPanel
        @like="handleLike"
        @archive="handleArchive"
        @reset="handleReset"
      />

      <div class="stats">
        <div class="stat-card">
          <span class="stat-label">Лайков</span>
          <strong>{{ likes }}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Статус</span>
          <strong>{{ status }}</strong>
        </div>
      </div>

      <div class="history-card">
        <h2>История действий</h2>
        <p v-if="history.length === 0" class="empty-state">Пока нет действий</p>
        <ul v-else class="history-list">
          <li v-for="item in history" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 920px;
  margin: 40px auto;
  padding: 20px;
}

.card {
  display: grid;
  gap: 20px;
  padding: 24px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

h1,
h2,
.subtitle,
.empty-state {
  margin: 0;
}

.subtitle {
  color: #64748b;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.stat-card,
.history-card {
  padding: 16px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.stat-card {
  display: grid;
  gap: 8px;
}

.stat-label {
  color: #64748b;
  font-size: 14px;
}

.history-list {
  margin: 12px 0 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
}

.empty-state {
  margin-top: 12px;
  color: #94a3b8;
}

@media (max-width: 640px) {
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
