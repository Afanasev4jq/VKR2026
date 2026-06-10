<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ""
  }
})

// TODO:
// 1. Описать defineEmits с событием update:modelValue
// 2. При вводе в input отправлять новое значение наверх
</script>

<template>
  <div class="search-input">
    <input
      :value="modelValue"
      type="text"
      placeholder="Поиск по урокам..."
    />
  </div>
</template>

<style scoped>
.search-input {
  display: flex;
}

input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
  outline: none;
}

input:focus {
  border-color: #2563eb;
}
</style>
