<script setup>
defineProps({
  total: Number,
  publishedCount: Number,
  draftCount: Number
})
</script>

<template>
  <div class="summary">
    <div class="item">
      <strong>{{ total }}</strong>
      <span>Всего уроков</span>
    </div>
    <div class="item">
      <strong>{{ publishedCount }}</strong>
      <span>Опубликовано</span>
    </div>
    <div class="item">
      <strong>{{ draftCount }}</strong>
      <span>Черновиков</span>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.item {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

strong {
  font-size: 24px;
}
</style>
