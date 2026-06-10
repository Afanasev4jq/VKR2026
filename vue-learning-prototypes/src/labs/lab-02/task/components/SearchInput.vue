<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

// TODO:
// 1. Объявить defineEmits
// 2. При вводе отправлять update:modelValue
</script>

<template>
  <input
    :value="modelValue"
    type="text"
    placeholder="Поиск по названию курса"
  />
</template>

<style scoped>
input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}
</style>
