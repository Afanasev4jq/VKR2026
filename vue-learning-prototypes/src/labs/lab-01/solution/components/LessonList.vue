<script setup>
defineProps({
  lessons: {
    type: Array,
    required: true
  }
})

defineEmits(["remove"])
</script>

<template>
  <div v-if="lessons.length" class="list">
    <article v-for="lesson in lessons" :key="lesson.id" class="lesson-card">
      <div>
        <h3>{{ lesson.title }}</h3>
        <p>{{ lesson.status === "published" ? "Опубликован" : "Черновик" }}</p>
      </div>
      <button type="button" @click="$emit('remove', lesson.id)">Удалить</button>
    </article>
  </div>
  <div v-else class="empty">Список пуст. Добавьте первый урок или измените фильтр.</div>
</template>

<style scoped>
.list {
  display: grid;
  gap: 12px;
}

.lesson-card {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 16px 18px;
  border-radius: 16px;
  background: white;
  border: 1px solid #e2e8f0;
}

h3,
p {
  margin: 0;
}

p {
  margin-top: 4px;
  color: #64748b;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 14px;
  background: #fee2e2;
  color: #b91c1c;
}

.empty {
  padding: 18px;
  border-radius: 16px;
  background: #f8fafc;
  color: #64748b;
  border: 1px dashed #cbd5e1;
}
</style>
