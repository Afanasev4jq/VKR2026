<script setup>
import { computed, onMounted, ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"
import SearchInput from "./components/SearchInput.vue"
import CourseList from "./components/CourseList.vue"
import { fetchCourses } from "./services/courseApi.js"

const route = useRoute()
const router = useRouter()

const search = ref(route.query.q ?? "")
const loading = ref(false)
const error = ref("")
const courses = ref([])

const filteredCourses = computed(() => {
  if (!search.value.trim()) {
    return courses.value
  }

  return courses.value.filter((course) =>
    course.title.toLowerCase().includes(search.value.toLowerCase())
  )
})

async function loadCourses() {
  loading.value = true
  error.value = ""

  try {
    courses.value = await fetchCourses()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

watch(search, (value) => {
  router.replace({
    query: value ? { q: value } : {}
  })
})

onMounted(() => {
  loadCourses()
})
</script>

<template>
  <div class="lab-container">
    <div class="lab-card">
      <h2>Асинхронный поиск и навигация</h2>
      <p class="subtitle">
        Реализуйте загрузку данных, поиск через query-параметр и собственный компонент
        ввода с v-model.
      </p>

      <SearchInput v-model="search" />

      <p v-if="loading" class="state">Загрузка курсов...</p>
      <p v-else-if="error" class="state error">{{ error }}</p>
      <p v-else-if="!filteredCourses.length" class="state">Ничего не найдено.</p>
      <CourseList v-else :items="filteredCourses" />

      <button type="button" class="reload-button" @click="loadCourses">
        Повторить загрузку
      </button>
    </div>
  </div>
</template>

<style scoped>
.lab-container {
  max-width: 980px;
  margin: 0 auto;
  padding: 12px;
}

.lab-card {
  display: grid;
  gap: 16px;
  padding: 24px;
  border-radius: 18px;
  background: white;
  border: 1px solid #e2e8f0;
}

h2,
.subtitle,
.state {
  margin: 0;
}

.subtitle,
.state {
  color: #64748b;
}

.error {
  color: #b91c1c;
}

.reload-button {
  justify-self: start;
  border: none;
  border-radius: 10px;
  padding: 12px 16px;
  background: #0f172a;
  color: white;
}
</style>
