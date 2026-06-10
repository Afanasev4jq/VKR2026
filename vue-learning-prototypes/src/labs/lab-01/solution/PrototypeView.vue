<script setup>
import { computed, ref } from "vue"
import FiltersPanel from "./components/FiltersPanel.vue"
import LessonForm from "./components/LessonForm.vue"
import LessonList from "./components/LessonList.vue"
import SummaryPanel from "./components/SummaryPanel.vue"

const lessons = ref([
  { id: 1, title: "Основы реактивности", status: "published" },
  { id: 2, title: "Условия и списки", status: "draft" },
  { id: 3, title: "Компоненты и события", status: "published" }
])

const search = ref("")
const status = ref("all")

const filteredLessons = computed(() => {
  return lessons.value.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(search.value.toLowerCase())
    const matchesStatus = status.value === "all" || lesson.status === status.value
    return matchesSearch && matchesStatus
  })
})

const total = computed(() => lessons.value.length)
const publishedCount = computed(() => {
  return lessons.value.filter((lesson) => lesson.status === "published").length
})
const draftCount = computed(() => {
  return lessons.value.filter((lesson) => lesson.status === "draft").length
})

function handleCreateLesson(payload) {
  const title = payload.title.trim()

  if (!title) {
    return
  }

  lessons.value.push({
    id: Date.now(),
    title,
    status: payload.status
  })
}

function handleRemoveLesson(id) {
  lessons.value = lessons.value.filter((lesson) => lesson.id !== id)
}
</script>

<template>
  <div class="lab-container">
    <div class="lab-card">
      <h2>Управление учебным каталогом</h2>
      <p class="subtitle">
        Соберите экран каталога с фильтрами, производными метриками и управлением списком
        через дочерние компоненты.
      </p>

      <SummaryPanel :total="total" :published-count="publishedCount" :draft-count="draftCount" />
      <LessonForm @submit="handleCreateLesson" />
      <FiltersPanel
        :search="search"
        :status="status"
        @update:search="search = $event"
        @update:status="status = $event"
      />
      <LessonList :lessons="filteredLessons" @remove="handleRemoveLesson" />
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
.subtitle {
  margin: 0;
}

.subtitle {
  color: #64748b;
}
</style>
