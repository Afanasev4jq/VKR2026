<script setup>
defineProps({})

// TODO:
// 1. принять emit
// 2. при нажатии Enter отправлять событие с новым тегом
</script>

<template>
  <input
      placeholder="Введите тег и нажмите Enter"
      @keydown.enter="$emit('add', $event.target.value); $event.target.value=''"
  />
</template>

<style scoped>
input {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  outline: none;
}
input:focus { border-color: #6366f1; }
</style>
