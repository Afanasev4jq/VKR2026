<script setup>
import { ref, computed } from "vue"
// PrototypeView.vue в solution
import FilterPanel from "../task/components/FilterPanel.vue"
import DataTable from "../task/components/DataTable.vue"
const dataset = [
  { id: 1, name: "Ali", status: "active" },
  { id: 2, name: "Bob", status: "inactive" },
  { id: 3, name: "Charlie", status: "active" },
  { id: 4, name: "David", status: "inactive" },
  { id: 5, name: "Eva", status: "active" }
]

const data = ref(dataset)

const filters = ref({
  search: "",
  status: ""
})

// Реактивная фильтрация во Vue файле
const filteredData = computed(() => {
  return data.value.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesStatus = filters.value.status === "" || item.status === filters.value.status
    return matchesSearch && matchesStatus
  })
})
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Реактивная фильтрация данных (Решение)</h1>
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
