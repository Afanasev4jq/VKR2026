<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="list">
    <article v-for="item in items" :key="item.id" class="course-card">
      <h3>{{ item.title }}</h3>
      <p>{{ item.category }}</p>
      <span>{{ item.lessons }} уроков</span>
    </article>
  </div>
</template>

<style scoped>
.list {
  display: grid;
  gap: 12px;
}

.course-card {
  display: grid;
  gap: 6px;
  padding: 16px 18px;
  border-radius: 16px;
  background: white;
  border: 1px solid #e2e8f0;
}

h3,
p,
span {
  margin: 0;
}

p,
span {
  color: #64748b;
}
</style>
