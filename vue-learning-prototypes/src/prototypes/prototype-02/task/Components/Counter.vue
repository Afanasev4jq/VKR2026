<script setup>
// TODO:
// Принять title и count через defineProps
</script>

<template>
  <div class="counter">
    <p class="label">{{ title }}</p>
    <p class="value">{{ count }}</p>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  padding: 16px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.label {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  font-weight: 600;
}

.value {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
}
</style>
