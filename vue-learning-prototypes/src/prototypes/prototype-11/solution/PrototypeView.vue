<script setup>
import { ref } from "vue"
import SearchInput from "./components/SearchInput.vue"

const search = ref("")

const lessons = [
  "Основы реактивности во Vue",
  "Props и emits в компонентах",
  "Паттерны условного рендеринга",
  "Загрузка данных из API",
  "Lifecycle hooks и очистка ресурсов"
]
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Пользовательский v-model (Решение)</h1>
      <p class="subtitle">
        Практика двусторонней привязки между родительским компонентом и пользовательским input.
      </p>

      <SearchInput v-model="search" />

      <div class="results">
        <p class="label">Текущий запрос: {{ search || "пусто" }}</p>

        <ul>
          <li
            v-for="lesson in lessons.filter(item => item.toLowerCase().includes(search.toLowerCase()))"
            :key="lesson"
          >
            {{ lesson }}
          </li>
        </ul>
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

.results {
  margin-top: 18px;
  padding: 18px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.label {
  margin-bottom: 12px;
  color: #475569;
  font-weight: 600;
}

ul {
  padding-left: 18px;
  color: #0f172a;
  display: grid;
  gap: 8px;
}
</style>
