<script setup>
defineProps({
  courses: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <ul class="course-list">
    <li v-for="course in courses" :key="course.id" class="course-item">
      <h2>{{ course.title }}</h2>
      <p>{{ course.description }}</p>
    </li>
  </ul>
</template>

<style scoped>
.course-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 14px;
}

.course-item {
  padding: 16px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

h2 {
  margin-bottom: 8px;
  font-size: 18px;
}

p {
  color: #6b7280;
}
</style>
