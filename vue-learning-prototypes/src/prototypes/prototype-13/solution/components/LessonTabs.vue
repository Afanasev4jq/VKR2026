<script setup>
defineProps({
  lessons: {
    type: Array,
    required: true
  },
  activeLessonId: {
    type: String,
    required: true
  }
})

defineEmits(["select"])
</script>

<template>
  <div class="tabs">
    <button
      v-for="lesson in lessons"
      :key="lesson.id"
      type="button"
      class="tab-button"
      :class="{ active: lesson.id === activeLessonId }"
      @click="$emit('select', lesson.id)"
    >
      {{ lesson.title }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tab-button {
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  padding: 10px 14px;
  background: white;
  color: #0f172a;
  cursor: pointer;
}

.tab-button.active {
  background: #0f172a;
  border-color: #0f172a;
  color: white;
}
</style>
