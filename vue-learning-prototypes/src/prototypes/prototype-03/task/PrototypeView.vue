<script setup>
import { ref } from "vue"
import TagInput from "./components/TagInput.vue"
import TagList from "./components/TagList.vue"

const tags = ref([])

// TODO:
// реализовать добавление тега
function handleAdd(tag) {
  // TODO:
  // 1. убрать пробелы
  // 2. не добавлять пустые значения
  // 3. добавить тег в массив
}

// TODO:
// реализовать удаление тега
function handleRemove(tag) {
  // TODO:
  // удалить тег из массива
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Управление тегами</h1>

      <TagInput @add="handleAdd" />

      <TagList
          :tags="tags"
          @remove="handleRemove"
      />
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

h1 {
  margin-bottom: 20px;
  text-align: center;
}
</style>
