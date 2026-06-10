<script setup>
defineProps({
  tags: Array
})

// TODO:
// 1. emit событие удаления
</script>

<template>
  <ul>
    <li v-for="(tag, index) in tags" :key="index">
      {{ tag }}
      <button @click="$emit('remove', tag)">x</button>
    </li>
  </ul>
</template>

<style scoped>
ul { list-style: none; padding: 0; }
li {
  display: inline-block;
  background: #f3f4f6;
  padding: 6px 12px;
  border-radius: 8px;
  margin: 4px;
}
button {
  margin-left: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #ef4444;
  font-weight: bold;
}
</style>