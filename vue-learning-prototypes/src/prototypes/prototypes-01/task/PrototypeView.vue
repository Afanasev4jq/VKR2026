<script setup>
import { ref, computed } from "vue"

import FilterPanel from "./components/FilterPanel.vue"
import DataTable from "./components/DataTable.vue"

// Данные
const dataset = [
  { id: 1, name: "Alice", status: "active" },
  { id: 2, name: "Bob", status: "inactive" },
  { id: 3, name: "Charlie", status: "active" },
  { id: 4, name: "David", status: "inactive" },
  { id: 5, name: "Eva", status: "active" }
]

const data = ref(dataset)

// Фильтры
const filters = ref({
  search: "",
  status: ""
})

// TODO: реализовать реактивную фильтрацию
const filteredData = computed(() => {
  // студент должен написать фильтрацию по имени и статусу
  return data.value
})
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Реактивная фильтрация данных</h1>
      <FilterPanel v-model:filters="filters" />
      <DataTable :items="filteredData" />
    </div>
  </div>
</template>

<style scoped>
.container { max-width: 900px; margin: 40px auto; padding: 20px; }
.card { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
h1 { font-size: 28px; margin-bottom: 20px; }
</style>
