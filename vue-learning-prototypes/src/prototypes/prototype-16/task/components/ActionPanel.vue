<script setup>
// TODO:
// 1. Объявить события like, archive и reset через defineEmits
// 2. В обработчиках отправлять нужные события

// Временная заглушка нужна только для того, чтобы стартовый экран задания не падал по клику.
const emit = () => {}

function emitLike() {
  // TODO: emit("like")
  emit("like")
}

function emitArchive() {
  // TODO: emit("archive")
  emit("archive")
}

function emitReset() {
  // TODO: emit("reset")
  emit("reset")
}
</script>

<template>
  <div class="actions">
    <button class="primary" @click="emitLike">Поставить лайк</button>
    <button class="secondary" @click="emitArchive">Архивировать</button>
    <button class="ghost" @click="emitReset">Сбросить</button>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

button {
  min-height: 42px;
  padding: 0 16px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
}

.primary {
  background: #2563eb;
  color: white;
}

.secondary {
  background: #f59e0b;
  color: white;
}

.ghost {
  background: #e2e8f0;
  color: #0f172a;
}
</style>
