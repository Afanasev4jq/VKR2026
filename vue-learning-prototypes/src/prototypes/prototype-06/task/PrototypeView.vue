<script setup>
import { ref, watch } from "vue"

const storageKey = "prototype-06-draft"
const draft = ref(localStorage.getItem(storageKey) ?? "")
const saveStatus = ref(draft.value ? "Черновик восстановлен из localStorage" : "Начните печатать, чтобы сохранить черновик")

// TODO:
// 1. Создать watch для draft
// 2. При каждом изменении сохранять новое значение в localStorage по storageKey
// 3. Если строка не пустая, ставить saveStatus = "Draft saved automatically"
// 4. Если строка пустая, ставить saveStatus = "Draft cleared"

function clearDraft() {
  draft.value = ""
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Watch и побочные эффекты</h1>
      <p class="subtitle">
        Практика реакции на изменения состояния с автоматическим сохранением черновика.
      </p>

      <textarea
        v-model="draft"
        rows="7"
        placeholder="Напишите здесь краткое описание урока..."
      ></textarea>

      <div class="actions">
        <button type="button" @click="clearDraft">Очистить черновик</button>
      </div>

      <div class="info-panel">
        <p class="status">{{ saveStatus }}</p>
        <p class="hint">Текущая длина: {{ draft.length }} символов</p>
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

textarea {
  width: 100%;
  resize: vertical;
  min-height: 180px;
  padding: 14px 16px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  outline: none;
  font: inherit;
}

textarea:focus {
  border-color: #2563eb;
}

.actions {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.info-panel {
  margin-top: 20px;
  padding: 16px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

.status {
  margin-bottom: 6px;
  font-weight: 600;
}

.hint {
  color: #6b7280;
}
</style>
