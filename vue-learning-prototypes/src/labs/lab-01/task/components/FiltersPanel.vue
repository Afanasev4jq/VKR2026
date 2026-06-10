<script setup>
defineProps({
  search: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true
  }
})

defineEmits(["update:search", "update:status"])
</script>

<template>
  <div class="filters">
    <input
      :value="search"
      type="text"
      placeholder="Поиск по названию"
      @input="$emit('update:search', $event.target.value)"
    />

    <select :value="status" @change="$emit('update:status', $event.target.value)">
      <option value="all">Все</option>
      <option value="draft">Черновик</option>
      <option value="published">Опубликован</option>
    </select>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 12px;
}

input,
select {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}
</style>
