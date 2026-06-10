<script setup>
import { computed, provide, ref } from "vue"
import BaseShell from "./components/BaseShell.vue"
import TaskBoard from "./components/TaskBoard.vue"
import ThemeInfo from "./components/ThemeInfo.vue"
import WorkspaceStats from "./components/WorkspaceStats.vue"
import { useWorkspaceTabs } from "./composables/useWorkspaceTabs.js"

const theme = ref("light")
const workspaceTitle = ref("Проект лабораторной работы")
const newTaskTitle = ref("")

const tabs = [
  {
    id: "overview",
    title: "Обзор",
    text: "Опишите назначение интерфейса, основные состояния и ожидаемый результат работы."
  },
  {
    id: "structure",
    title: "Структура",
    text: "Разделите интерфейс на layout, панель задач, блок статистики и вложенный компонент настроек."
  },
  {
    id: "result",
    title: "Результат",
    text: "Проверьте, что вкладки, задачи, тема и вложенные компоненты работают согласованно."
  }
]

const tasks = ref([
  { id: 1, title: "Собрать общий layout через slots", done: true },
  { id: 2, title: "Вынести вкладки в composable", done: false },
  { id: 3, title: "Передать тему через provide/inject", done: false }
])

const { activeTab, activeItem, selectTab } = useWorkspaceTabs(tabs)

const totalTasks = computed(() => tasks.value.length)
const completedTasks = computed(() => {
  return tasks.value.filter((task) => task.done).length
})
const progressPercent = computed(() => {
  if (!totalTasks.value) {
    return 0
  }

  return Math.round((completedTasks.value / totalTasks.value) * 100)
})

function addTask() {
  const title = newTaskTitle.value.trim()

  if (!title) {
    return
  }

  tasks.value.push({
    id: Date.now(),
    title,
    done: false
  })
  newTaskTitle.value = ""
}

function toggleTask(id) {
  const task = tasks.value.find((item) => item.id === id)

  if (task) {
    task.done = !task.done
  }
}

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark"
}

provide("theme", theme)
provide("toggleTheme", toggleTheme)
provide("workspaceTitle", workspaceTitle)
</script>

<template>
  <div class="lab-container">
    <BaseShell :class="theme">
      <template #header>
        <div>
          <h2>{{ workspaceTitle }}</h2>
          <p class="subtitle">
            Соберите рабочее пространство: вкладки, задачи, статистику, слоты и вложенные настройки.
          </p>
        </div>
      </template>

      <section class="workspace-grid">
        <div class="main-column">
          <div class="tabs">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              type="button"
              :class="{ active: activeTab === tab.id }"
              @click="selectTab(tab.id)"
            >
              {{ tab.title }}
            </button>
          </div>

          <article class="content-card">
            <span class="card-label">Текущая вкладка</span>
            <h3>{{ activeItem?.title }}</h3>
            <p>{{ activeItem?.text }}</p>
          </article>

          <form class="task-form" @submit.prevent="addTask">
            <input v-model="newTaskTitle" type="text" placeholder="Новая задача" />
            <button type="submit">Добавить</button>
          </form>

          <TaskBoard :tasks="tasks" @toggle="toggleTask" />
        </div>

        <aside class="side-column">
          <WorkspaceStats
            :total="totalTasks"
            :completed="completedTasks"
            :progress="progressPercent"
          />
          <ThemeInfo />
        </aside>
      </section>

      <template #footer>
        <span class="footer-note">
          В этой лабораторной важно связать несколько механизмов Vue в один устойчивый интерфейс.
        </span>
      </template>
    </BaseShell>
  </div>
</template>

<style scoped>
.lab-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 12px;
}

h2,
.subtitle,
h3,
p {
  margin: 0;
}

.subtitle,
.footer-note,
p {
  color: #64748b;
}

.workspace-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 18px;
}

.main-column,
.side-column {
  display: grid;
  gap: 14px;
  align-content: start;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tabs button {
  border: none;
  cursor: pointer;
  border-radius: 999px;
  padding: 10px 14px;
  background: #e2e8f0;
  color: #0f172a;
  font-weight: 700;
}

.tabs button.active {
  background: #0f172a;
  color: white;
}

.content-card,
.task-form {
  border: 1px solid #e2e8f0;
  background: #f8fafc;
}

.content-card {
  display: grid;
  gap: 8px;
  padding: 18px;
  border-radius: 16px;
}

.card-label {
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.task-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px;
  padding: 12px;
  border-radius: 14px;
}

.task-form input {
  min-width: 0;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 11px 12px;
}

.task-form button {
  border: none;
  cursor: pointer;
  border-radius: 10px;
  padding: 0 14px;
  background: #0f172a;
  color: white;
  font-weight: 700;
}

@media (max-width: 860px) {
  .workspace-grid {
    grid-template-columns: 1fr;
  }
}
</style>
