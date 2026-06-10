<script setup>
import { computed } from "vue"
import { useRoute, useRouter } from "vue-router"
import LessonTabs from "./components/LessonTabs.vue"

const route = useRoute()
const router = useRouter()

const lessons = [
  {
    id: "reactivity",
    title: "Реактивность",
    description: "Поймите refs, reactive-состояние и computed-значения."
  },
  {
    id: "components",
    title: "Компоненты",
    description: "Разделяйте интерфейсы на props, emits и переиспользуемые блоки."
  },
  {
    id: "routing",
    title: "Маршрутизация",
    description: "Переходите между экранами и синхронизируйте UI с URL."
  }
]

const activeLessonId = computed(() => {
  return route.query.lesson ?? lessons[0].id
})

const activeLesson = computed(() => {
  return lessons.find((lesson) => lesson.id === activeLessonId.value) ?? lessons[0]
})

function openLesson(lessonId) {
  // TODO:
  // 1. Вызвать router.push
  // 2. Передать query с lesson: lessonId
  // 3. Сохранить остальные query параметры через spread route.query
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Query-параметры роутера</h1>
      <p class="subtitle">
        Практика синхронизации выбранного урока с query-строкой URL.
      </p>

      <LessonTabs
        :lessons="lessons"
        :active-lesson-id="activeLessonId"
        @select="openLesson"
      />

      <section class="lesson-card">
        <p class="pill">Текущий урок в query: {{ activeLessonId }}</p>
        <h2>{{ activeLesson.title }}</h2>
        <p>{{ activeLesson.description }}</p>
      </section>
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

.lesson-card {
  margin-top: 20px;
  padding: 22px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.pill {
  display: inline-block;
  margin-bottom: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 13px;
  font-weight: 700;
}

h2 {
  margin-bottom: 10px;
}

.lesson-card p:last-child {
  color: #475569;
  line-height: 1.6;
}
</style>
