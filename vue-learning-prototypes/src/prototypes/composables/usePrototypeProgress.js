import { computed, ref, watch } from "vue"

const STORAGE_KEY = "vue-learning-prototypes-progress"

const savedProgress = loadProgress()
const progressState = ref(savedProgress)

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

watch(
  progressState,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

export function usePrototypeProgress(prototypeId = null) {
  const prototypeKey = prototypeId == null ? null : String(prototypeId)

  const prototypeProgress = computed(() => {
    if (!prototypeKey) {
      return null
    }

    return progressState.value[prototypeKey] ?? {
      opened: false,
      completed: false,
      completedAt: null
    }
  })

  function ensureEntry(id) {
    const key = String(id)

    if (!progressState.value[key]) {
      progressState.value[key] = {
        opened: false,
        completed: false,
        completedAt: null
      }
    }

    return progressState.value[key]
  }

  function markOpened(id = prototypeId) {
    if (id == null) {
      return
    }

    ensureEntry(id).opened = true
  }

  function toggleCompleted(id = prototypeId) {
    if (id == null) {
      return
    }

    const entry = ensureEntry(id)
    entry.completed = !entry.completed
    entry.completedAt = entry.completed ? new Date().toISOString() : null
  }

  function isCompleted(id) {
    return Boolean(progressState.value[String(id)]?.completed)
  }

  return {
    progressState,
    prototypeProgress,
    markOpened,
    toggleCompleted,
    isCompleted
  }
}
