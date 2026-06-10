<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from "vue"
import { getPrototypeById } from "@/prototypes/prototypesList.js"
import { usePrototypeProgress } from "@/prototypes/composables/usePrototypeProgress.js"
import SandboxEditor from "@/Pages/components/sandbox/SandboxEditor.vue"
import { getPrototypeSandboxConfig } from "@/prototypes/sandboxConfigs.js"

const props = defineProps({
  prototypeId: {
    type: Number,
    required: true
  },
  mode: {
    type: String,
    required: true
  }
})

const prototype = computed(() => getPrototypeById(props.prototypeId))

const currentLoader = computed(() => {
  if (!prototype.value) {
    return null
  }

  return props.mode === "solution" ? prototype.value.solution : prototype.value.task
})

const currentView = computed(() => {
  if (!currentLoader.value) {
    return null
  }

  return defineAsyncComponent(currentLoader.value)
})

const { prototypeProgress, markOpened, toggleCompleted } = usePrototypeProgress(props.prototypeId)
const activeOverlay = ref(null)

const modeLabel = computed(() => {
  return props.mode === "solution" ? "Режим решения" : "Режим задания"
})

const showLearningTools = computed(() => props.mode === "task")
const sandboxConfig = computed(() => {
  if (props.mode !== "task") {
    return null
  }

  return getPrototypeSandboxConfig(props.prototypeId)
})

function toggleOverlay(name) {
  activeOverlay.value = activeOverlay.value === name ? null : name
}

function handleToggleCompleted() {
  toggleCompleted()
}

onMounted(() => {
  markOpened()
})
</script>

<template>
  <div v-if="prototype" class="prototype-page">
    <section class="learning-panel">
      <div class="panel-head">
        <div>
          <p class="eyebrow">Шаг {{ prototype.order }} · Прототип {{ prototype.id }}</p>
          <h1>{{ prototype.title }}</h1>
          <p class="description">{{ prototype.description }}</p>
        </div>

        <span class="mode-chip">{{ modeLabel }}</span>
      </div>

      <div class="compact-shell">
        <aside class="compact-sidebar">
          <div class="quick-tools">
            <button
              v-if="showLearningTools"
              type="button"
              class="icon-button"
              :class="{ active: activeOverlay === 'theory' }"
              title="Теория"
              @click="toggleOverlay('theory')"
            >
              i
            </button>

            <button
              v-if="showLearningTools"
              type="button"
              class="icon-button"
              :class="{ active: activeOverlay === 'hints' }"
              title="Подсказки"
              @click="toggleOverlay('hints')"
            >
              ?
            </button>

            <button
              type="button"
              class="icon-button success"
              :class="{ active: prototypeProgress?.completed }"
              :title="prototypeProgress?.completed ? 'Снять отметку прохождения' : 'Отметить как пройдено'"
              @click="handleToggleCompleted"
            >
              ✓
            </button>

            <div v-if="showLearningTools && activeOverlay" class="popover-card">
              <div class="overlay-head">
                <h2>{{ activeOverlay === "theory" ? "Теория" : "Подсказки" }}</h2>
                <button type="button" class="close-button" @click="activeOverlay = null">
                  ×
                </button>
              </div>

              <ul>
                <li
                  v-for="item in activeOverlay === 'theory' ? prototype.theory : prototype.hints"
                  :key="item"
                >
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </aside>

        <div class="compact-main">
          <SandboxEditor v-if="sandboxConfig" :config="sandboxConfig" />
          <component :is="currentView" v-else />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.prototype-page {
  padding: 24px 0 40px;
}

.learning-panel {
  max-width: 1180px;
  margin: 0 auto;
  width: calc(100% - 40px);
  padding: 24px;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  display: grid;
  gap: 24px;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.eyebrow {
  margin-bottom: 8px;
  color: #2563eb;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1 {
  margin: 0 0 10px;
  color: #0f172a;
}

.description {
  color: #475569;
  line-height: 1.6;
}

.mode-chip {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: fit-content;
  height: fit-content;
  padding: 8px 12px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 13px;
  font-weight: 700;
}

.compact-shell {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.compact-sidebar {
  position: relative;
}

.compact-main {
  min-width: 0;
}

.quick-tools {
  position: relative;
  display: grid;
  gap: 10px;
  width: fit-content;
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

.icon-button.success {
  background: #dcfce7;
  color: #166534;
}

.icon-button.success.active {
  background: #166534;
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

.popover-card::before {
  content: "";
  position: absolute;
  top: 12px;
  left: -8px;
  width: 16px;
  height: 16px;
  background: white;
  border-top: 1px solid #dbeafe;
  border-left: 1px solid #dbeafe;
  transform: rotate(-45deg);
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
  .panel-head {
    display: grid;
    grid-template-columns: 1fr;
  }

  .learning-panel {
    width: calc(100% - 24px);
  }

  .compact-shell {
    grid-template-columns: 1fr;
  }

  .quick-tools {
    grid-auto-flow: column;
  }

  .popover-card {
    top: calc(100% + 14px);
    left: 0;
  }

  .popover-card::before {
    top: -8px;
    left: 16px;
    transform: rotate(45deg);
  }
}
</style>
