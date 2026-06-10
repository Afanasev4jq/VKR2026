<script setup>
import { computed, onMounted, ref, watch } from "vue"
import { Repl, useStore } from "@vue/repl"
import Monaco from "@vue/repl/monaco-editor"

const props = defineProps({
  config: {
    type: Object,
    required: true
  }
})

const showOutput = ref(true)
const outputMode = ref("preview")
const cloneFiles = (files) => Object.fromEntries(Object.entries(files).map(([name, code]) => [name, String(code)]))

const store = useStore({
  showOutput,
  outputMode
}, "")

const defaultImportMap = {
  imports: {
    "vue-router": "https://esm.sh/vue-router@4"
  }
}

const replEditorOptions = {
  showErrorText: false,
  autoSaveText: false,
  monacoOptions: {
    automaticLayout: true,
    fontSize: 14,
    lineHeight: 22,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    padding: { top: 16, bottom: 16 }
  }
}

const sandboxKey = computed(() => `${props.config.entry}-${Object.keys(props.config.files).join("|")}`)

watch(
  () => props.config,
  async (nextConfig) => {
    if (!nextConfig) {
      return
    }

    store.setImportMap(defaultImportMap)
    await store.setFiles(cloneFiles(nextConfig.files), nextConfig.entry)
    store.setActive(nextConfig.entry)
  },
  { deep: true }
)

async function resetSandbox() {
  store.setImportMap(defaultImportMap)
  await store.setFiles(cloneFiles(props.config.files), props.config.entry)
  store.setActive(props.config.entry)
}

onMounted(async () => {
  store.setImportMap(defaultImportMap)
  await store.setFiles(cloneFiles(props.config.files), props.config.entry)
  store.setActive(props.config.entry)
})
</script>

<template>
  <div class="sandbox-shell">
    <div class="sandbox-head">
      <div>
        <h2>{{ config.title }}</h2>
        <p>{{ config.description }}</p>
      </div>

      <button type="button" class="reset-button" @click="resetSandbox">
        Сбросить код
      </button>
    </div>

    <div class="repl-wrapper">
      <Repl
        :key="sandboxKey"
        :store="store"
        :editor="Monaco"
        theme="dark"
        :preview-theme="false"
        :clear-console="false"
        :show-compile-output="false"
        :show-import-map="false"
        :show-open-source-map="false"
        :show-ssr-output="false"
        :show-ts-config="false"
        :editor-options="replEditorOptions"
      />
    </div>
  </div>
</template>

<style scoped>
.sandbox-shell {
  display: grid;
  gap: 16px;
}

.sandbox-head {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 16px;
}

.sandbox-head h2 {
  margin: 0 0 8px;
  color: #0f172a;
}

.sandbox-head p {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.reset-button {
  border: none;
  cursor: pointer;
  padding: 10px 14px;
  border-radius: 999px;
  background: #0f172a;
  color: white;
  font-weight: 700;
}

.repl-wrapper {
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid #dbeafe;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08);
  background: #0f172a;
  min-height: 720px;
}

:deep(.vue-repl) {
  min-height: 720px;
  --bg: #0f172a;
  --bg-soft: #111827;
  --border: rgba(148, 163, 184, 0.18);
  --text: #e2e8f0;
  --text-light: #cbd5e1;
  --color-branding: #38bdf8;
}

:deep(.split-pane) {
  min-height: 720px;
}

:deep(.split-pane .left),
:deep(.split-pane .right) {
  min-height: 720px;
}

:deep(.file-selector),
:deep(.tab-buttons) {
  background: #111827;
}

:deep(.file) {
  font-size: 13px;
}

:deep(.file.active),
:deep(.tab-buttons button.active) {
  background: rgba(56, 189, 248, 0.08);
}

:deep(.editor-container),
:deep(.output-container) {
  background: #0f172a;
}

:deep(.editor-floating) {
  display: none;
}

:deep(.preview-iframe) {
  background: white;
}

@media (max-width: 720px) {
  .sandbox-head {
    display: grid;
    grid-template-columns: 1fr;
  }

  .repl-wrapper,
  :deep(.vue-repl),
  :deep(.split-pane),
  :deep(.split-pane .left),
  :deep(.split-pane .right) {
    min-height: 640px;
  }
}
</style>
