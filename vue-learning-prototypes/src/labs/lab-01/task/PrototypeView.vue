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
  // TODO:
  // 1. Отфильтровать lessons по строке search
  // 2. Если status !== "all", оставить только уроки с выбранным статусом
  // 3. Вернуть итоговый список
})

const total = computed(() => lessons.value.length)
const publishedCount = computed(() => {
  // TODO: посчитать количество опубликованных уроков
})
const draftCount = computed(() => {
  // TODO: посчитать количество черновиков
})

function handleCreateLesson(payload) {
  // TODO:
  // 1. Проверить, что payload.title не пустой после trim()
  // 2. Добавить новый урок в lessons
}

function handleRemoveLesson(id) {
  // TODO: удалить урок по id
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
а