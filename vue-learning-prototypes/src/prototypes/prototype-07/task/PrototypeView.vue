<script setup>
import { onMounted, ref } from "vue"
import CourseList from "./components/CourseList.vue"
import { fetchCourses } from "./services/courseApi.js"

const courses = ref([])
const isLoading = ref(false)
const errorMessage = ref("")

async function loadCourses() {
  // TODO:
  // 1. Перед началом запроса поставить isLoading.value = true
  // 2. Очистить errorMessage
  // 3. Вызвать fetchCourses() и сохранить результат в courses.value
  // 4. Если произошла ошибка, записать error.message в errorMessage.value
  // 5. В конце запроса поставить isLoading.value = false
}

onMounted(() => {
  loadCourses()
})
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Загрузка данных из API</h1>
      <p class="subtitle">
        Практика загрузки данных, обработки ошибок и повторных запросов.
      </p>

      <div class="actions">
        <button type="button" @click="loadCourses" :disabled="isLoading">
          {{ isLoading ? "Загрузка..." : "Обновить курсы" }}
        </button>
      </div>

      <div v-if="isLoading" class="state-block">
        Загрузка курсов...
      </div>

      <div v-else-if="errorMessage" class="state-block error-state">
        <p>{{ errorMessage }}</p>
        <button type="button" @click="loadCourses">Повторить</button>
      </div>

      <CourseList v-else :courses="courses" />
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

.actions {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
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
