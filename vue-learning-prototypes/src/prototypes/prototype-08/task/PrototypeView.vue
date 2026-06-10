<script setup>
import { onMounted, ref } from "vue"
import PostList from "./components/PostList.vue"
import { fetchPosts } from "./services/postApi.js"

const posts = ref([])
const search = ref("")
const isLoading = ref(false)
const errorMessage = ref("")

async function loadPosts() {
  // TODO:
  // 1. Перед запросом поставить isLoading.value = true
  // 2. Очистить errorMessage.value
  // 3. Вызвать fetchPosts() и сохранить результат в posts.value
  // 4. Если произошла ошибка, записать error.message в errorMessage.value
  // 5. В finally поставить isLoading.value = false
}

onMounted(() => {
  loadPosts()
})
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Работа с внешним API</h1>
      <p class="subtitle">
        Загружайте посты из JSONPlaceholder и обрабатывайте реальные асинхронные состояния интерфейса.
      </p>

      <div class="toolbar">
        <input
          v-model="search"
          type="text"
          placeholder="Поиск по постам..."
        />

        <button type="button" @click="loadPosts" :disabled="isLoading">
          {{ isLoading ? "Загрузка..." : "Обновить" }}
        </button>
      </div>

      <div v-if="isLoading" class="state-block">
        Загрузка постов...
      </div>

      <div v-else-if="errorMessage" class="state-block error-state">
        <p>{{ errorMessage }}</p>
        <button type="button" @click="loadPosts">Повторить</button>
      </div>

      <div v-else-if="!posts.length" class="state-block">
        Посты не найдены.
      </div>

      <PostList v-else :posts="posts" :search="search" />
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 960px;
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

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 18px;
}

input {
  flex: 1;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  outline: none;
}

input:focus {
  border-color: #2563eb;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.state-block {
  min-height: 180px;
  display: grid;
  place-items: center;
  text-align: center;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  padding: 24px;
}

.error-state {
  gap: 12px;
}
</style>
