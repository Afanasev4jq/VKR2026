<script setup>
import { computed, defineAsyncComponent, ref } from "vue"
import { getLabById } from "@/labs/labsList.js"
import { getLabSandboxConfig } from "@/prototypes/sandboxConfigs.js"
import SandboxEditor from "./components/sandbox/SandboxEditor.vue"

const props = defineProps({
  labId: {
    type: Number,
    required: true
  },
  mode: {
    type: String,
    required: true
  }
})

const lab = computed(() => getLabById(props.labId))
const activeOverlay = ref(null)

const currentLoader = computed(() => {
  if (!lab.value) {
    return null
  }

  return props.mode === "solution" ? lab.value.solution : lab.value.task
})

const currentView = computed(() => {
  if (!currentLoader.value) {
    return null
  }

  return defineAsyncComponent(currentLoader.value)
})

const modeLabel = computed(() => {
  return props.mode === "solution" ? "Режим решения" : "Режим задания"
})

const sandboxConfig = computed(() => {
  if (props.mode === "solution") {
    return null
  }

  return getLabSandboxConfig(props.labId)
})

function toggleOverlay(name) {
  activeOverlay.value = activeOverlay.value === name ? null : name
}
</script>

<template>
  <div v-if="lab" class="lab-page">
    <section class="lab-shell">
      <router-link to="/" class="back-link">← Назад к каталогу</router-link>

      <div class="lab-head">
        <div class="head-copy">
          <p class="eyebrow">Лабораторная работа {{ lab.id }}</p>
          <h1>{{ lab.title }}</h1>
          <p class="description">{{ lab.description }}</p>
        </div>

        <div class="head-side">
          <span class="mode-chip">{{ modeLabel }}</span>
          <div class="goal-card">
            <strong>Цель работы</strong>
            <p>{{ lab.goal }}</p>
          </div>
        </div>
      </div>

      <div class="skills-row">
        <span v-for="skill in lab.skills" :key="skill">{{ skill }}</span>
      </div>

      <div class="content-shell">
        <aside class="tools-column">
          <button
            v-if="mode === 'task'"
            type="button"
            class="icon-button"
            :class="{ active: activeOverlay === 'theory' }"
            @click="toggleOverlay('theory')"
          >
            i
          </button>
          <button
            v-if="mode === 'task'"
            type="button"
            class="icon-button"
            :class="{ active: activeOverlay === 'hints' }"
            @click="toggleOverlay('hints')"
          >
            ?
          </button>

          <div v-if="mode === 'task' && activeOverlay" class="popover-card">
            <div class="overlay-head">
              <h2>{{ activeOverlay === "theory" ? "Теория" : "Подсказки" }}</h2>
              <button type="button" class="close-button" @click="activeOverlay = null">
                ×
              </button>
            </div>

            <ul>
              <li
                v-for="item in activeOverlay === 'theory' ? lab.theory : lab.hints"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </aside>

        <div class="lab-content">
          <SandboxEditor v-if="sandboxConfig" :config="sandboxConfig" />
          <component :is="currentView" v-else />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.lab-page {
  padding: 24px 0 40px;
}

.lab-shell {
  max-width: 1180px;
  margin: 0 auto;
  width: calc(100% - 40px);
  padding: 24px;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  display: grid;
  gap: 20px;
}

.back-link {
  width: fit-content;
  text-decoration: none;
  color: #1d4ed8;
  font-size: 14px;
  font-weight: 700;
}

.back-link:hover {
  color: #1e3a8a;
}

.lab-head {
  display: flex;
  justify-content: space-between;
  gap: 24px;
}

.head-copy {
  display: grid;
  gap: 10px;
}

.eyebrow {
  margin: 0;
  color: #2563eb;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: #0f172a;
}

.description {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.head-side {
  display: grid;
  align-content: start;
  gap: 12px;
  max-width: 360px;
}

.mode-chip {
  display: inline-flex;
  width: fit-content;
  padding: 8px 12px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 13px;
  font-weight: 700;
}

.goal-card {
  display: grid;
  gap: 8px;
  padding: 16px 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #dbeafe;
}

.goal-card strong {
  color: #0f172a;
}

.goal-card p {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skills-row span {
  padding: 7px 11px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1e40af;
  font-size: 13px;
  font-weight: 700;
}

.content-shell {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.tools-column {
  position: relative;
  display: grid;
  gap: 10px;
  width: fit-content;
}

.lab-content {
  min-width: 0;
}

.icon-button,
.close-button {
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-button {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #0f172a;
  font-size: 18px;
  font-weight: 800;
}

.icon-button.active {
  background: #0f172a;
  color: white;
}

.popover-card {
  position: absolute;
  top: 0;
  left: calc(100% + 16px);
  z-index: 20;
  width: min(420px, calc(100vw - 96px));
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
}

.overlay-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.overlay-head h2 {
  margin: 0;
}

.close-button {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 20px;
}

.popover-card ul {
  padding-left: 18px;
  display: grid;
  gap: 10px;
  color: #475569;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .lab-head {
    display: grid;
  }

  .lab-shell {
    width: calc(100% - 24px);
  }

  .content-shell {
    grid-template-columns: 1fr;
  }

  .tools-column {
    grid-auto-flow: column;
  }

  .popover-card {
    top: calc(100% + 14px);
    left: 0;
  }
}
</style>
