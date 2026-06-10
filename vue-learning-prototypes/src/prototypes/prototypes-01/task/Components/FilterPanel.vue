<script setup>
defineProps({
  filters: Object
})

const emit = defineEmits(["update:filters"])
</script>

<template>
  <div class="filters">
    <input
        placeholder="Поиск по имени"
        :value="filters.search"
        @input="emit('update:filters', {...filters, search: $event.target.value})"
    />

    <select
        :value="filters.status"
        @change="emit('update:filters', {...filters, status: $event.target.value})"
    >
      <option value="">Все</option>
      <option value="active">Активные</option>
      <option value="inactive">Неактивные</option>
    </select>
  </div>
</template>

<style scoped>
.filters { display: flex; gap: 12px; margin-bottom: 20px; }
input, select { padding: 10px; border-radius: 8px; border: 1px solid #d1d5db; outline: none; }
input:focus, select:focus { border-color: #6366f1; }
</style>
